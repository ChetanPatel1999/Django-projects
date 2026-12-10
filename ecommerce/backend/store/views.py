from django.http import JsonResponse
from django.shortcuts import render
from .models import Product, Category ,Cart, CartItem, Order, OrderItem
from .serializers import ProductSerializer, CategorySerializer, CartSerializer, CartItemSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import  permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import User
from .serializers import UserSerializer, RegisterSerializer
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
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart,created = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    product = Product.objects.get(id=product_id)
    cart, created = Cart.objects.get_or_create(user=request.user)
    cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)
    if not created:
        cart_item.quantity += 1
        cart_item.save()
    return Response({'message': 'Product added to cart', 'cart': CartSerializer(cart).data})   

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_cart_item(request):
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity')
    cart = Cart.objects.get(user=request.user)
    try:
        cart_item = CartItem.objects.get(cart=cart, product_id=product_id)
        cart_item.quantity = quantity
        cart_item.save()
        return Response({'message': 'Cart item updated', 'cart': CartSerializer(cart).data})
    except CartItem.DoesNotExist:
        return Response({'error': 'Product not found in cart'}, status=404)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    product_id = request.data.get('product_id')
    cart = Cart.objects.get(user=request.user)
    try:
        cart_item = CartItem.objects.get(cart=cart, product_id=product_id)
        cart_item.delete()
        return Response({'message': 'Product removed from cart', 'cart': CartSerializer(cart).data})
    except CartItem.DoesNotExist:
        return Response({'error': 'Product not found in cart'}, status=404) 


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    try:
      data=request.data
      name=data.get('name')
      address=data.get('address')
      phone_number=data.get('phone_number')
      payment_method=data.get('payment_method', 'Cash on Delivery')
      cart = Cart.objects.get(user=request.user)
      if not cart or not cart.items.exists():
        return Response({'error': 'Cart is empty'}, status=400)
      total_price = sum(float(item.product.price) * item.quantity for item in cart.items.all())
    #create order
      order= Order.objects.create(user=request.user, total_price=total_price)
    #create order items
      for item in cart.items.all():
        OrderItem.objects.create(order=order, product=item.product, quantity=item.quantity, price=item.product.price)

   # Clear the cart after creating the order
      cart.items.all().delete()
      return Response({'message': 'Order created successfully', 'order_id': order.id})
    except Exception as e:
        return Response({'error': str(e)}, status=500)


@api_view(['POST'])
@permission_classes([AllowAny])    
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({'message': 'User registered successfully', 'user': UserSerializer(user).data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)