from django.http import JsonResponse
from django.shortcuts import render
from .models import Product, Category ,Cart, CartItem
from .serializers import ProductSerializer, CategorySerializer, CartSerializer, CartItemSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response


# Create your views here.
@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_product_by_id(request, product_id):
    try:
        product = Product.objects.get(id=product_id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=404)

@api_view(['GET'])
def get_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_cart(request):
    cart,created = Cart.objects.get_or_create(user=None)
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(['POST'])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    product = Product.objects.get(id=product_id)
    cart, created = Cart.objects.get_or_create(user=None)
    cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)
    if not created:
        cart_item.quantity += 1
        cart_item.save()
    return Response({'message': 'Product added to cart', 'cart': CartSerializer(cart).data})   

@api_view(['POST'])
def update_cart_item(request):
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity')
    cart = Cart.objects.get(user=None)
    try:
        cart_item = CartItem.objects.get(cart=cart, product_id=product_id)
        cart_item.quantity = quantity
        cart_item.save()
        return Response({'message': 'Cart item updated', 'cart': CartSerializer(cart).data})
    except CartItem.DoesNotExist:
        return Response({'error': 'Product not found in cart'}, status=404)

@api_view(['POST'])
def remove_from_cart(request):
    product_id = request.data.get('product_id')
    cart = Cart.objects.get(user=None)
    try:
        cart_item = CartItem.objects.get(cart=cart, product_id=product_id)
        cart_item.delete()
        return Response({'message': 'Product removed from cart', 'cart': CartSerializer(cart).data})
    except CartItem.DoesNotExist:
        return Response({'error': 'Product not found in cart'}, status=404) 



