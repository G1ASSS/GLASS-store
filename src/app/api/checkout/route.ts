import { NextResponse } from "next/server";
import { createOrder, createTransaction } from "@/lib/repositories/order-repository";
import { getCatalogProductById } from "@/lib/repositories/catalog-repository";
import { prisma } from "@/lib/db/postgres";
import { requireSession } from "@/lib/auth-guards";
import { validatePromoCode } from "@/lib/promos";

interface CheckoutItemInput {
  productId: string;
  title?: string;
  image?: string;
  quantity: number;
}

interface ShippingAddressInput {
  label?: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
}

export async function POST(request: Request) {
  try {
    const authResult = await requireSession();
    if (authResult.error) return authResult.error;
    const userId = authResult.session.user.id;

    const body = (await request.json()) as {
      shippingAddressId?: string;
      shippingAddress?: ShippingAddressInput;
      shippingMethod?: "standard" | "express";
      items?: CheckoutItemInput[];
      currency?: string;
      paymentMethod?: string;
      promoCode?: string;
      transactionNo?: string;
    };

    const {
      shippingAddressId,
      shippingAddress,
      shippingMethod = "standard",
      items,
      currency = "USD",
      paymentMethod,
      promoCode,
      transactionNo,
    } = body;

    if (!Array.isArray(items) || items.length === 0 || !paymentMethod) {
      return NextResponse.json(
        { error: "items and paymentMethod are required" },
        { status: 400 }
      );
    }

    // Verify address belongs to user or save manual address for user
    let resolvedAddressId: string | undefined;
    if (shippingAddressId) {
      const existingAddr = await prisma.address.findFirst({
        where: { id: shippingAddressId, userId },
      });
      resolvedAddressId = existingAddr?.id;
    }

    if (!resolvedAddressId && shippingAddress?.fullName && shippingAddress?.addressLine1 && shippingAddress?.city) {
      const createdAddr = await prisma.address.create({
        data: {
          userId,
          label: shippingAddress.label?.trim() || "Shipping",
          fullName: shippingAddress.fullName.trim(),
          phone: shippingAddress.phone?.trim() || "",
          addressLine1: shippingAddress.addressLine1.trim(),
          addressLine2: shippingAddress.addressLine2?.trim(),
          city: shippingAddress.city.trim(),
          state: shippingAddress.state?.trim(),
          country: shippingAddress.country?.trim() || "Myanmar",
          postalCode: shippingAddress.postalCode?.trim(),
        },
      });
      resolvedAddressId = createdAddr.id;
    }

    // Resolve authoritative catalog prices from MongoDB
    const resolvedItems: Array<{
      productId: string;
      title: string;
      image: string;
      quantity: number;
      unitPrice: number;
      total: number;
    }> = [];

    for (const item of items) {
      if (!item.productId || typeof item.quantity !== "number" || item.quantity < 1 || !Number.isInteger(item.quantity)) {
        return NextResponse.json(
          { error: "Each item must have a valid productId and positive integer quantity" },
          { status: 400 }
        );
      }

      const catalogProduct = await getCatalogProductById(item.productId);
      if (!catalogProduct) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 404 }
        );
      }

      const unitPrice = catalogProduct.priceUSD;
      const lineTotal = Math.round(unitPrice * item.quantity * 100) / 100;
      resolvedItems.push({
        productId: catalogProduct.id,
        title: catalogProduct.title,
        image: catalogProduct.images?.[0] || "",
        quantity: item.quantity,
        unitPrice,
        total: lineTotal,
      });
    }

    const subtotalUSD =
      Math.round(resolvedItems.reduce((sum, i) => sum + i.total, 0) * 100) / 100;
    const promoResult = promoCode ? validatePromoCode(promoCode, subtotalUSD) : null;
    const discountUSD = promoResult?.discountUSD ?? 0;
    const discountedSubtotal = Math.max(0, subtotalUSD - discountUSD);
    const shippingCostUSD =
      shippingMethod === "express" ? 15 : subtotalUSD > 200 ? 0 : 8;
    const totalUSD =
      Math.round((discountedSubtotal + shippingCostUSD) * 100) / 100;

    const order = await createOrder({
      userId,
      shippingAddressId: resolvedAddressId,
      subtotal: subtotalUSD,
      shippingCost: shippingCostUSD,
      total: totalUSD,
      currency,
      paymentMethod,
      promoCode: promoResult?.promo?.code,
      items: resolvedItems,
    });

    await prisma.trackingEvent.create({
      data: {
        orderId: order.id,
        status: "pending",
        note: transactionNo
          ? `Order placed. Submitted payment reference: ${transactionNo}`
          : "Order placed and awaiting payment verification.",
      },
    });

    if (transactionNo?.trim()) {
      await createTransaction({
        userId,
        orderId: order.id,
        provider: paymentMethod,
        providerRef: transactionNo.trim(),
        amount: totalUSD,
        currency,
        status: "pending",
      });
    }

    await prisma.cartItem.deleteMany({ where: { userId } });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to process checkout",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
