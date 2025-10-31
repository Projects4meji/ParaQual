from django.shortcuts import render

def home(request):
    """Home page view"""
    # Hero Section 1 Content
    hero_heading = "TAPPING CREATIVITY"
    hero_title = "Learn Share and Succeed"
    hero_description = "Ofqual Regulated NVQ Qualifications in Occupational Health and Safety. Get competitive edge with globally accepted and recognised qualifications."
    
    # Courses Data
    courses = [
        {
            'title': 'ProQual Level 7 Diploma in Strategic Health and Safety Leadership and Management',
            'assessment_method': 'Online',
            'qualification_type': 'NVQ Courses',
            'awarding_body': 'ProQual',
            'price_one_off': '1400',
            'price_monthly': '1400',
            'months': 1,
            'level': 'Level 7',
            'image': 'Level7.avif'
        },
        {
            'title': 'ProQual Level 6 NVQ Diploma in OHS Practice',
            'assessment_method': 'Online',
            'qualification_type': 'NVQ Courses',
            'awarding_body': 'ProQual',
            'price_one_off': '1000',
            'price_monthly': '1000',
            'months': 1,
            'level': 'Level 6',
            'image': 'Level6.avif'
        },
        {
            'title': 'ProQual Level 3 NVQ Certificate in OHS',
            'assessment_method': 'Online',
            'qualification_type': 'NVQ Courses',
            'awarding_body': 'ProQual',
            'price_one_off': '600',
            'price_monthly': '600',
            'months': 1,
            'level': 'Level 3',
            'image': 'Level3.avif'
        }
    ]
    
    # Hero Section 2 Content
    hero2_title = "REGISTRATION AND DELIVERY PROCESS"
    hero2_subtitle = "Complete your qualification from the convenience of your own workplace"
    
    process_steps = [
        {
            'title': 'Select the right Qualification',
            'description': 'Select the suitable qualification and pay through debit/credit card'
        },
        {
            'title': 'Contact your Assessor',
            'description': 'Start submitting the evidence of your competence from the workplace after the induction'
        },
        {
            'title': 'Achieve the Qualification',
            'description': 'Submit the required evidence against all the learning outcomes and get your certificate after quality review'
        }
    ]
    
    context = {
        'title': 'Home - ParaQual',
        'hero_heading': hero_heading,
        'hero_title': hero_title,
        'hero_description': hero_description,
        'courses': courses,
        'hero2_title': hero2_title,
        'hero2_subtitle': hero2_subtitle,
        'process_steps': process_steps,
    }
    return render(request, 'paraqual/home.html', context)

def course_proqual_level7(request):
    """ProQual Level 7 course page"""
    context = {
        'title': 'ProQual Level 7 Diploma - ParaQual',
    }
    return render(request, 'paraqual/course_proqual_level7.html', context)

def course_proqual_level6(request):
    """ProQual Level 6 course page"""
    context = {
        'title': 'ProQual Level 6 Diploma - ParaQual',
    }
    return render(request, 'paraqual/course_proqual_level6.html', context)

def course_proqual_level3(request):
    """ProQual Level 3 course page"""
    context = {
        'title': 'ProQual Level 3 Certificate - ParaQual',
    }
    return render(request, 'paraqual/course_proqual_level3.html', context)

def faq(request):
    """FAQ page view"""
    faq_data = [
        {
            'question': 'What is your fee refund policy?',
            'answer': 'You can make a refund within 30 calendar days of your purchase if you haven\'t yet submitted an assessment to your designated assessor. If you have submitted the assessment then there shall be some deductions before the refund is processed. Don\'t worry, we shall only charge you the actual cost and will not financially burden you as we want to maintain our credibility as fair and transparent.',
        },
        {
            'question': 'For how long, my registration shall be valid for a course?',
            'answer': '24 Months',
        },
        {
            'question': 'Are these regulated Qualifications?',
            'answer': 'Yes, All qualification we offer are Ofqual Regulated through ProQual Awarding Body which is highly renowned.',
        },
        {
            'question': 'Can I fail NVQ qualification or assessment?',
            'answer': 'No. If your submitted evidence doesn\'t meet the criteria, the assessor shall advise you to re-submit with additional evidence/details. You can re-submit as many times as you want.',
        },
        {
            'question': 'What if I purchased the Qualification on installments of 12 months but I complete the qualification earlier?',
            'answer': 'Your certificate from the awarding body shall only be claimed once you make the 100% payment. You can either wait for 12 months or pay the outstanding amount in a lump sum and we shall claim your final Qualification Certificate accordingly.',
        },
    ]
    
    context = {
        'title': 'FAQ - ParaQual',
        'faqs': faq_data,
    }
    return render(request, 'paraqual/faq.html', context)

def contact(request):
    """Contact page view"""
    if request.method == 'POST':
        # Handle form submission here
        # For now, we'll just redirect back to the contact page
        pass
    
    context = {
        'title': 'Contact - ParaQual',
    }
    return render(request, 'paraqual/contact.html', context)

def privacy_policy(request):
    """Privacy Policy page view"""
    context = {
        'title': 'Privacy Policy - ParaQual',
    }
    return render(request, 'paraqual/privacy_policy.html', context)

def cookie_policy(request):
    """Cookie Policy page view"""
    context = {
        'title': 'Cookie Policy - ParaQual',
    }
    return render(request, 'paraqual/cookie_policy.html', context)
