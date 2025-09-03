from django.shortcuts import render, get_object_or_404
from .models import Product, Category


def home(request):
    categories = Category.objects.all()
    featured_products = Product.objects.filter(badge__in=['NEW', 'SALE', 'POPULAR'])[:6]
    all_products = Product.objects.all()

    context = {
        'categories': categories,
        'featured_products': featured_products,
        'all_products': all_products,
    }
    return render(request, 'home.html', context)


def product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug)
    related_products = Product.objects.filter(category=product.category).exclude(id=product.id)[:4]

    context = {
        'product': product,
        'related_products': related_products,
    }
    return render(request, 'product_detail.html', context)


def category_products(request, slug):
    category = get_object_or_404(Category, slug=slug)
    products = Product.objects.filter(category=category)

    context = {
        'category': category,
        'products': products,
    }
    return render(request, 'category_products.html', context)