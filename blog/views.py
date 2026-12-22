from django.shortcuts import render, get_object_or_404
from .models import Article

def accueil(request):
    articles = Article.objects.all().order_by('-date_creation')
    return render(request, 'blog/accueil.html', {'articles': articles})

def detail_article(request, article_id):
    article = get_object_or_404(Article, pk=article_id)
    return render(request, 'blog/detail.html', {'article': article})