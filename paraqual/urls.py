from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('courses/proqual-level-7/', views.course_proqual_level7, name='course_proqual_level7'),
    path('courses/proqual-level-6/', views.course_proqual_level6, name='course_proqual_level6'),
    path('courses/proqual-level-3/', views.course_proqual_level3, name='course_proqual_level3'),
    path('faq/', views.faq, name='faq'),
    path('contact/', views.contact, name='contact'),
    path('privacy-policy/', views.privacy_policy, name='privacy_policy'),
    path('cookie-policy/', views.cookie_policy, name='cookie_policy'),
]
