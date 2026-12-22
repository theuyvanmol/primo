"""Case-study data and renderer for /work/<slug>/ pages.

Layout and motion are modelled on editorial agency project pages: a full-bleed
hero, a facts bar, a large intro, an asymmetric image mosaic, a feature section,
a side-scrolling strip and a related-work list. No results, ratings or testimonials
are invented: copy describes what was built and why.
"""
import json
from pathlib import Path
from html import escape as esc

ROOT = Path(__file__).resolve().parents[1]
SIZES = json.loads((ROOT / 'assets/work/sizes.json').read_text())

# (file, alt) pairs are relative to assets/work/<slug>/
CASES = [
 dict(slug='paddlepod', name='PaddlePod', short='PaddlePod', sector='Family swimming, play & cafe', logo=None,
  market='North East England, UK', live='',
  services=['website-development','digital-marketing','seo-content'],
  title='PaddlePod: Website, Booking Experience & Brand Campaign | PRIMO Group',
  description='PRIMO designed the PaddlePod booking experience and Swim. Eat. Play. campaign for a family venue offering swimming lessons, soft play and a cafe in North East England.',
  keywords=['swim school website design','family venue booking experience','Killingworth swimming lessons','swim eat play campaign'],
  intro='A booking experience and campaign look that presents swimming, soft play and a cafe as one family visit.',
  hero_alt='PaddlePod Swim. Eat. Play. booking experience design with a tablet beside a bright indoor pool',
  facts=[('Client','PaddlePod'),('Sector','Family swimming, play & cafe'),('Market','North East England, UK'),('Services','Website, booking experience, campaign')],
  lead='One venue, three reasons to visit: the website and campaign had to make that clear in a glance.',
  paras=['PaddlePod brings swimming lessons, a soft play area and a cafe together under one roof. Parents want to know what is on, who it suits and how to book, so we organised the experience around Swim, Eat and Play.',
         'The booking experience starts with two simple choices, venue and activity, then a clear next step. It is designed to work first on a phone, where most parents will plan their visit.',
         'The campaign brings the venue’s own photography together with the brand colours of deep navy and bright yellow, so adverts, social posts and the website all feel like PaddlePod.'],
  gallery=[('brand.webp','PaddlePod One visit, three kinds of fun campaign artwork covering swim, play and eat'),('play.webp','The PaddlePod soft play area with climbing frames'),('cafe.webp','Tomato soup with bread served at the PaddlePod cafe'),('pool.webp','The PaddlePod teaching pool with wall graphics')],
  feature=('A calm way to book a visit','Venue first, then activity, then one clear button. The booking steps keep the page light so a parent can choose a session in a few taps.',['Venue and activity chooser','Swim, Eat and Play sections','Mobile first booking steps','Brand colours carried across every page'],'pool.webp','The PaddlePod teaching pool and wall graphics'),
  strip=[],
  did=['Booking experience design','Swim. Eat. Play. campaign concept','Website structure and page design','Campaign artwork for social and display','Photography selection and treatment'],
 ),
 dict(slug='icamp-thailand', name='iCamp Thailand', short='iCamp Thailand', sector='Summer camps & education', logo=None,
  market='Thailand', live='',
  services=['digital-marketing','paid-advertising','website-development'],
  title='iCamp Thailand: Campaign Creative & Camp Promotion | PRIMO Group',
  description='PRIMO created the Childhood Is For Living campaign and Active Discovery English Camp artwork for iCamp Thailand, a children’s summer camp and English camp provider.',
  keywords=['summer camp marketing Thailand','English camp advertising','children camp campaign creative','iCamp Thailand'],
  intro='Campaign creative that sells the feeling of camp first and the programme details second.',
  hero_alt='iCamp Thailand Childhood is for living campaign creative with children joining hands in a circle',
  facts=[('Client','iCamp Thailand'),('Sector','Summer camps & education'),('Market','Thailand'),('Services','Campaign creative, advertising, digital')],
  lead='Parents choose a camp on a feeling of trust, so the campaign leads with real moments of play.',
  paras=['iCamp Thailand runs summer camps and English camps for children. The campaign line, Childhood is for living, sits over real photography of teamwork, play and outdoor adventure.',
         'The same idea runs from an editorial style magazine spread through to social posts, so a parent sees one clear voice on every channel.',
         'Programme promotions, such as the Active Discovery English Camp, use a bolder poster format with the offer and the sign-up message easy to read on a phone.'],
  gallery=[('spread.webp','iCamp Thailand editorial campaign spread with the line Childhood is for living'),('campers.webp','iCamp Thailand campers jumping with their arms raised on the grass'),('rope.webp','Camp team pulling a rope in an outdoor challenge')],
  feature=('A camp poster built for the phone','The Active Discovery English Camp artwork puts the programme name, the offer and the sign-up line in a clear order, on a portrait format that suits social stories and chat apps.',['Programme name and brand lockup','Offer message in large type','Portrait format for stories','Photography that shows the setting'],'active.webp','Active Discovery English Camp poster with kayaks on a lake'),
  strip=[],
  did=['Childhood is for living campaign concept','Editorial and social campaign artwork','Programme promotion posters','Photography direction and selection','Paid social creative formats'],
 ),
 dict(slug='kong-tattoo-care-uk', name='KONG Tattoo Care UK', short='KONG UK', sector='Lifestyle & tattoo care', logo='kong-wordmark',
  market='United Kingdom', year_note='', live='',
  services=['website-development','digital-marketing','seo-content'],
  title='KONG Tattoo Care UK: Ecommerce Website & Marketing | PRIMO Group',
  description='How PRIMO built the KONG Tattoo Care UK ecommerce website, campaign imagery and search-ready product pages for UK tattoo artists and customers.',
  keywords=['tattoo aftercare website','UK ecommerce design','KONG Tattoo Care','campaign photography direction'],
  intro='A UK storefront and campaign look for tattoo aftercare, organised around the stage of healing rather than a long product list.',
  hero_alt='KONG aftercare products on a studio chair beside a tattoo artist at work',
  facts=[('Client','KONG Tattoo Care'),('Sector','Tattoo aftercare & lifestyle'),('Market','United Kingdom'),('Services','Website, campaign content, SEO')],
  lead='Tattoo aftercare is bought at a specific moment, so the website had to explain what to use and when.',
  paras=['KONG Tattoo Care sells aftercare for new and healed tattoos. A first-time customer and a collector have different questions, so the UK site groups products by healing stage: cleanse, glow, renew, defend and expert care.',
         'The campaign imagery places each range in a believable tattoo studio setting, with dark, high-contrast lighting that matches the KONG mascot and packaging. The same visual language runs through the product pages, collection banners and paid social creative.',
         'In-person activity also feeds the brand story. Street-team promotions in Newcastle, scan-to-win giveaways and aftercare sample handouts sit alongside the online store, so the website and the shopping-centre activity tell one story.'],
  gallery=[('defend.webp','KONG Defend sun protection on a window ledge in a tattoo studio'),('renew.webp','KONG Renew tattoo butter and repair serum on a lit tray'),('street.webp','KONG street team promoting tattoo aftercare at Eldon Square, Newcastle'),('expert.webp','Tattoo artist at work with KONG Expert Tattoo Glide in the foreground'),('scan.webp','KONG promoters with a scan-to-win sign by a Christmas tree in Newcastle'),('promo.webp','KONG Defend Your Ink promotion in a Newcastle shopping centre')],
  feature=('Built for browsing by healing stage','The storefront leads with the question a customer actually has: what do I use today? Collections, product pages and guides follow the same stage-based structure, which keeps navigation simple and gives search engines clear, descriptive pages to understand.',['Stage-based collections and product pages','Campaign imagery in a consistent studio style','Descriptive titles, headings and image text for search','Mobile layouts for shoppers who arrive from social media'],'balm.webp','The KONG Glow tattoo balm tin in dark studio lighting'),
  strip=[('site.webp','KONG UK website design shown in a browser'),('phone.webp','KONG product page on a phone')],
  did=['Website design and build for the UK store','Product range structure and collection pages','Campaign image direction and creative formats','On-page SEO for UK tattoo aftercare searches','Content for in-person promotions and giveaways'],
 ),
 dict(slug='kong-tattoo-care-thailand', name='KONG Tattoo Care Thailand', short='KONG Thailand', sector='Lifestyle & tattoo care', logo='kong-mascot',
  market='Thailand', live='',
  services=['website-development','digital-marketing','paid-advertising'],
  title='KONG Tattoo Care Thailand: Storefront, Studio Partners & Content | PRIMO',
  description='PRIMO built the KONG Tattoo Care Thailand storefront and partner-studio content, connecting tattoo studios in Pattaya and beyond with aftercare and merchandise.',
  keywords=['Thailand ecommerce website','tattoo studio partners Pattaya','KONG Thailand','headless WooCommerce storefront'],
  intro='A Thailand storefront and partner-studio story that connects aftercare, merchandise and the tattoo community.',
  hero_alt='A tattooed arm holding a KONG Glow tattoo balm tin',
  facts=[('Client','KONG Tattoo Care Thailand'),('Sector','Tattoo aftercare, merchandise & community'),('Market','Thailand'),('Services','Storefront, content, advertising')],
  lead='In Thailand the brand lives in tattoo studios as much as online, so the storefront had to celebrate both.',
  paras=['KONG works with tattoo studios and artists across Thailand. We designed a storefront that sits in front of the existing store back end, so products, stock and orders keep working while customers get a faster, more distinctive shopping experience.',
         'Photography comes from real studio visits, partner shops and community events, mixed with product studio shots and merchandise. That keeps the brand credible with artists while still reading clearly for first-time buyers.',
         'Content is written for the way people browse in Thailand: mobile first, image led and ready for bilingual copy.'],
  gallery=[('team.webp','KONG team members posing in a tattoo studio with a neon sign'),('aftercare.webp','A tattooed arm holding KONG aftercare products'),('artists.webp','Artists and customers at a KONG studio visit'),('community.webp','Tattoo artist at work during a KONG studio session'),('award.webp','KONG presenting at a tattoo event'),('kit.webp','KONG aftercare kit with advanced soap, balm and lotion')],
  feature=('A storefront that sits in front of the store','A headless approach keeps the existing WooCommerce back end for products and orders, and replaces the public site with a faster, branded front end. The result can be developed and improved without disturbing day-to-day store management.',['Branded storefront connected to the existing store','Merchandise and aftercare in one catalogue','Partner studio and community storytelling','Image-led, mobile-first layouts'],'hoodie.webp','KONG gorilla hoodie product photograph'),
  strip=[('defend.webp','KONG Defend hydrating sunscreen tube on a dark surface'),('neon.webp','Tattoo studio with a neon heal sign')],
  did=['Storefront design and development','Integration planning with the existing store','Partner studio and community photography direction','Merchandise and aftercare product presentation','Content structure ready for Thai and English copy'],
 ),
 dict(slug='kong-tattoo-care', name='KONG Tattoo Care', short='KONG Global', sector='Lifestyle & tattoo culture', logo='kong-wordmark',
  market='Global brand: UK and Thailand', live='',
  services=['website-development','digital-marketing','seo-content'],
  title='KONG Tattoo Care Website Design & Brand Content | PRIMO Group',
  description='PRIMO designs websites and campaign content for KONG Tattoo Care, a tattoo aftercare brand operating in the UK and Thailand.',
  keywords=['tattoo care brand website','lifestyle brand design','KONG Tattoo Care'],
  intro='One recognisable brand across two markets: the KONG look, adapted for the UK and for Thailand.',
  hero_alt='KONG Renew tattoo butter and repair serum on a dark lit tray',
  facts=[('Client','KONG Tattoo Care'),('Sector','Lifestyle & tattoo culture'),('Markets','United Kingdom, Thailand'),('Services','Websites, content, SEO')],
  lead='A strong mascot and a clear product system let the same brand feel at home in Newcastle and in Pattaya.',
  paras=['KONG Tattoo Care has a recognisable visual language. Our work keeps that identity consistent while allowing each market its own site, imagery and content.',
         'The UK site focuses on stage-based aftercare and campaign photography. The Thailand site focuses on partner studios, merchandise and community. Both are built to be easy to extend with new products and content.',
         'Explore each market in detail on its own case study.'],
  gallery=[('thai-hero.webp','KONG Glow tattoo balm on a tattooed arm'),('uk-glow.webp','KONG foam cleanser and balm beside a tattoo artist in a London studio setting'),('uk-street.webp','KONG UK street team at Eldon Square, Newcastle'),('th-team.webp','KONG team in a Thailand tattoo studio'),('uk-balm.webp','KONG Glow tattoo balm tin'),('th-kit.webp','KONG aftercare kit')],
  feature=('Two markets, one system','A shared set of brand rules, product naming and photography style sits behind both websites. New ranges and campaigns can be adapted for either market without starting again.',['Consistent brand system','Market-specific content and imagery','Shared product structure','Search-ready page templates'],'balm.webp','',),
  strip=[],
  did=['Brand-consistent web design for two markets','Product and collection structure','Photography and campaign direction','Technical SEO foundations'],
  more_links=[('kong-tattoo-care-uk','KONG Tattoo Care UK'),('kong-tattoo-care-thailand','KONG Tattoo Care Thailand')],
 ),
 dict(slug='replica-landscapes', name='Replica Landscapes', short='Replica Landscapes', sector='Artificial plants & landscaping', logo=None,
  market='United Kingdom', live='',
  services=['website-development','seo-content','digital-marketing'],
  title='Replica Landscapes: Ecommerce Website & SEO Migration | PRIMO Group',
  description='PRIMO is rebuilding the Replica Landscapes artificial plants and trees catalogue as a fast, search-friendly UK ecommerce website.',
  keywords=['artificial plants website','ecommerce migration','UK landscaping ecommerce','product catalogue SEO'],
  intro='Moving a large artificial plants catalogue to a faster site, while keeping every product findable in search.',
  hero_alt='Replica Landscapes artificial living wall, olive tree, palm and bamboo screen',
  facts=[('Client','Replica Landscapes'),('Sector','Artificial plants, trees & living walls'),('Market','United Kingdom'),('Services','Website build, migration, SEO')],
  lead='A catalogue this size needs clear structure, fast pages and careful handling of existing search visibility.',
  paras=['Replica Landscapes supplies artificial trees, living walls, hedging, screening and seasonal greenery. Customers compare sizes, finishes and use cases, so product pages need to be clear and quick to scan.',
         'We are moving the catalogue away from a restrictive platform to a modern site that we control, exporting products, images and data, and planning redirects so existing pages keep their search value.',
         'The design lets the products do the talking: large photography, simple filters and straightforward routes to a quote or purchase.'],
  gallery=[('wall.webp','Artificial jungle living wall panel, one metre square'),('olive.webp','Artificial olive tree in a bright room'),('bamboo.webp','Artificial UV-resistant bamboo screen in a trough'),('palm.webp','Artificial areca palm in a black planter')],
  feature=('Structured for search and for shoppers','Category pages, product titles, descriptions and image text are planned before launch, and old URLs are mapped to their new equivalents. That protects existing visibility and gives search engines a clean structure to crawl.',['Category and product structure planned for search','Redirect plan for existing URLs','Fast, mobile-friendly product pages','Quote and enquiry routes for larger projects'],'search.webp','Example search listings for artificial trees and living walls'),
  strip=[('site.webp','Replica Landscapes website design in a browser frame')],
  did=['Product and image export from the existing platform','New storefront design and build','URL mapping and redirect planning','Category and product page SEO','Launch checks and handover'],
 ),
 dict(slug='geisha', name='Geisha Asia & Fusion', short='Geisha', sector='Restaurants & hospitality', logo='geisha-asia',
  market='North East England, UK', live='',
  services=['website-development','digital-marketing','paid-advertising'],
  title='Geisha Asia & Fusion: Restaurant Website & Marketing | PRIMO Group',
  description='PRIMO designs the Geisha Asia and Geisha Fusion restaurant website, menus, specials and promotions, with an immersive dark design and clear booking routes.',
  keywords=['restaurant website design','Newcastle restaurant marketing','Geisha Asia','Geisha Fusion'],
  intro='An immersive, dark and elegant restaurant site where menus, specials and bookings are never more than a tap away.',
  hero_alt='Geisha Fusion artwork with a stylised face in red and black',
  facts=[('Client','Geisha Asia & Geisha Fusion'),('Sector','Restaurants & hospitality'),('Market','North East England'),('Services','Website, promotions, advertising')],
  lead='Two venues, two moods, one brand: the website lets guests choose their experience before they enter.',
  paras=['Geisha runs two restaurants, Asia and Fusion. The site opens with a simple choice between them, then carries each venue’s own artwork, menus and offers.',
         'Menus are presented clearly for every occasion, including main, drinks, desserts, brunch, Sunday and Christmas, with allergen information easy to find. Specials such as bottomless brunch, cocktails and daytime offers get their own immersive banners.',
         'The same artwork and colours extend into social stories, posters and gift card promotions so every touchpoint feels like the venue.'],
  gallery=[('room.webp','Geisha dining room under pink blossom trees and glowing lanterns'),('brunch.webp','Geisha Fusion bottomless brunch promotional artwork'),('cocktails.webp','Geisha Asia cocktail menu banner'),('daytime.webp','Geisha Asia daytime special banner'),('lantern.webp','Lantern canopy and blossom ceiling inside Geisha'),('story.webp','Geisha brunch advert in a social story format')],
  feature=('Menus, specials and bookings in one place','Guests usually want three things: what is on the menu, what is special right now and how to book. The site puts each of those a tap away, with promotional banners that can change by season.',['Venue chooser for Asia and Fusion','Full menus including allergens','Immersive banners for specials','Gift card and function enquiries'],'site.webp','Geisha website design in a browser frame'),
  strip=[],
  did=['Venue selector and website design','Menu presentation for every occasion','Specials and promotion banners','Social and paid creative formats','Booking and gift card journeys'],
 ),
 dict(slug='thebay', name='THE BAY', short='THE BAY', sector='Family, learning & leisure', logo=None,
  market='Local families', live='',
  services=['website-development','digital-marketing'],
  title='THE BAY: Website, Booking & Voucher System | PRIMO Group',
  description='PRIMO redesigned the THE BAY website and built a booking flow, gift voucher experience and customer portal for a family swimming, learning and cafe venue.',
  keywords=['booking system website','family venue website design','gift voucher page'],
  intro='A calmer, clearer website with a booking flow, vouchers and an account area for a family venue.',
  hero_alt='Bright indoor pool at THE BAY with soft light',
  facts=[('Client','THE BAY'),('Sector','Family, learning & leisure'),('Market','Local families'),('Services','Website, booking system, portal')],
  lead='Parents need to find a session, book it and manage it in a few taps.',
  paras=['THE BAY combines swimming, learning, play and a cafe. The new site presents each part clearly, with warm photography and gentle motion.',
         'We rebuilt booking as a step-by-step flow instead of one long page, designed a gift voucher page with an envelope animation, and created a portal where staff and families manage their details.'],
  gallery=[('cafe.webp','The cafe area at THE BAY'),('learning.webp','Learning space at THE BAY'),('play.webp','Play area at THE BAY'),('ocean.webp','Soft ocean-toned light at THE BAY')],
  feature=('Booking that fits on a phone','A guided booking flow, clearer session choices and a voucher journey replace a long scroll with focused steps.',['Step-by-step booking flow','Gift voucher experience','Profile photos and account area','Gentle motion with reduced-motion support'],'goggles.webp','Swimming goggles at THE BAY'),
  strip=[],
  did=['Website redesign','Booking flow design and front end','Voucher page with animation','Customer and staff portal','Brand-matched photography treatment'],
 ),
 dict(slug='british-learning-centre', name='British Learning Centre', short='BLC', sector='Education', logo='blc-lasalle',
  market='Asia & online', live='',
  services=['digital-marketing','website-development','paid-advertising'],
  title='British Learning Centre: Education Marketing & Websites | PRIMO Group',
  description='PRIMO supports British Learning Centre with parent-focused content, programme pages and advertising, including booklets and winter camp promotion.',
  keywords=['education marketing','school website','learning centre digital marketing','Vietnam education marketing'],
  intro='Helping an education brand communicate clearly with parents, from the first question to the next conversation.',
  hero_alt='British Learning Centre logo',
  facts=[('Client','British Learning Centre'),('Sector','Education'),('Market','Asia & online'),('Services','Website, content, advertising')],
  lead='A parent’s decision needs useful information, delivered in the right order.',
  paras=['Families choosing learning support want to understand subjects, age groups, teaching approach and the next step. The site and campaigns are organised around those questions.',
         'Recent work includes a Primary Practice Workbooks section for the programmes area, built to match the existing booklets page, and promotional content for the Winter Camp 2026.',
         'Content, advertising and website pages share one message so each step leads naturally to an enquiry.'],
  gallery=[], feature=None, strip=[],
  did=['Programme and booklets pages','Parent-focused content planning','Winter camp promotional content','Consistent website and campaign messaging'],
 ),
 dict(slug='grand-ho-tram', name='The Grand Ho Tram & The Bluffs', short='Grand Ho Tram', sector='Resort & golf hospitality', logo='grand-ho-tram',
  market='Vietnam & international', live='',
  services=['paid-advertising','digital-marketing','seo-content'],
  title='The Grand Ho Tram & The Bluffs: Destination Marketing | PRIMO Group',
  description='PRIMO plans destination marketing for The Grand Ho Tram and The Bluffs, connecting resort and golf storytelling with paid media, content and search.',
  keywords=['resort marketing Vietnam','golf destination marketing','hospitality advertising'],
  intro='Destination marketing that connects a resort and golf experience with a clear customer journey.',
  hero_alt='The Grand Ho Tram logo',
  facts=[('Client','The Grand Ho Tram & The Bluffs'),('Sector','Resort & golf hospitality'),('Market','Vietnam & international'),('Services','Advertising, content, SEO')],
  lead='Travel and golf audiences choose an experience as well as a place.',
  paras=['A local leisure guest and an international golfer arrive with different questions. Audience planning, language and campaign context reflect those differences.',
         'We connect creative ideas, paid media and landing pages so each campaign leads somewhere useful, and measurement follows the actions that matter to the resort.'],
  gallery=[], feature=None, strip=[],
  did=['Audience and market planning','Paid media planning','Destination content and landing pages','Search and measurement foundations'],
 ),
]
BYSLUG = {c['slug']: c for c in CASES}
LOGO_BG = {'british-learning-centre': '#12263f', 'grand-ho-tram': '#1b2a2a'}


def _img(prefix, slug, f, alt, lazy=True, cls=''):
    w, h = SIZES.get(slug + '/' + f, (1100, 825))
    return ('<img src="%sassets/work/%s/%s" alt="%s" width="%d" height="%d"%s%s>' %
            (prefix, slug, f, esc(alt, quote=True), w, h, ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"', (' class="%s"' % cls) if cls else ''))


def render_case(c, prefix, link, crumb, service_cards, SM, cta_html, client_art):
    slug = c['slug']
    hero_img = (Path(ROOT / 'assets/work' / slug / 'hero.webp')).exists()
    if hero_img:
        hero = '<figure class="cs-hero-img">%s</figure>' % _img(prefix, slug, 'hero.webp', c['hero_alt'], lazy=False)
    else:
        bg = LOGO_BG.get(slug, '#1b1a17')
        hero = '<figure class="cs-hero-img cs-hero-logo" style="--bg:%s">%s</figure>' % (bg, client_art(c['logo'], prefix))
    facts = ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (esc(k), esc(v)) for k, v in c['facts'])
    paras = ''.join('<p>%s</p>' % esc(p) for p in c['paras'])
    out = ['<article class="cs">',
           '<header class="cs-hero">%s<div class="cs-hero-in wrap">%s<p class="cs-kicker">%s</p><h1>%s</h1><p class="cs-sub">%s</p></div></header>' % (hero, crumb, esc(c['sector'].upper()), esc(c['name']), esc(c['intro'])),
           '<section class="cs-facts"><div class="wrap"><dl>%s</dl></div></section>' % facts,
           '<section class="cs-intro"><div class="wrap cs-r"><h2 class="cs-lead">%s</h2><div class="cs-copy">%s</div></div></section>' % (esc(c['lead']), paras)]
    g = c['gallery']
    if g:
        figs = ''.join('<figure class="cs-m cs-m%d cs-r" data-p="%s">%s</figure>' % (i + 1, '0.06' if i % 2 else '0.1', _img(prefix, slug, f, a)) for i, (f, a) in enumerate(g[:6]))
        out.append('<section class="cs-mosaic"><div class="wrap"><div class="cs-grid n%d">%s</div></div></section>' % (len(g[:6]), figs))
    if c.get('feature'):
        t, body, pts, f, alt = c['feature']
        out.append('<section class="cs-feature"><div class="wrap cs-two"><div class="cs-r"><p class="cs-kicker">HIGHLIGHT</p><h2>%s</h2><p>%s</p><ul class="cs-points">%s</ul></div><figure class="cs-r cs-feat-img">%s</figure></div></section>' %
                   (esc(t), esc(body), ''.join('<li>%s</li>' % esc(p) for p in pts), _img(prefix, slug, f, alt or c['name'])))
    if c.get('strip'):
        items = ''.join('<figure class="cs-s">%s</figure>' % _img(prefix, slug, f, a) for f, a in c['strip'])
        out.append('<section class="cs-strip" aria-label="More from this project"><div class="cs-strip-track">%s</div></section>' % items)
    out.append('<section class="cs-did"><div class="wrap cs-two"><div class="cs-r"><p class="cs-kicker">WHAT WE DID</p><h2>The work behind %s</h2></div><ul class="cs-points big cs-r">%s</ul></div></section>' % (esc(c['short']), ''.join('<li>%s</li>' % esc(p) for p in c['did'])))
    out.append('<section class="cs-services"><div class="wrap"><p class="cs-kicker">SERVICES USED</p><h2>Services behind this project</h2>%s</div></section>' % service_cards(prefix, [SM[k] for k in c['services']]))
    # more work
    more = [x for x in CASES if x['slug'] != slug][:6]
    rows = ''.join('<li><a href="%swork/%s/"><span class="cs-more-n">%s</span><span class="cs-more-s">%s</span><span class="cs-more-a" aria-hidden="true">↗</span></a></li>' % (prefix, x['slug'], esc(x['name']), esc(x['sector'])) for x in more)
    out.append('<section class="cs-more"><div class="wrap"><p class="cs-kicker">OUR WORK</p><h2>More projects</h2><ul>%s</ul><p><a class="page-secondary" href="%swork/">See all work ↗</a></p></div></section>' % (rows, prefix))
    out.append(cta_html)
    out.append('</article>')
    return ''.join(out)


def jsonld(c, base, org_id):
    url = base + 'work/' + c['slug'] + '/'
    imgs = []
    d = ROOT / 'assets/work' / c['slug']
    if (d / 'hero.webp').exists():
        imgs.append(base + 'assets/work/%s/hero.webp' % c['slug'])
    imgs += [base + 'assets/work/%s/%s' % (c['slug'], f) for f, _ in c['gallery'][:5]]
    return {'@type': 'CreativeWork', '@id': url + '#case', 'name': c['name'] + ' case study', 'headline': c['title'].split(' | ')[0], 'description': c['description'],
            'url': url, 'inLanguage': 'en-GB', 'keywords': ', '.join(c['keywords']), 'genre': c['sector'], 'image': imgs,
            'creator': {'@id': org_id}, 'about': {'@type': 'Organization', 'name': c['name']}, 'spatialCoverage': c['market'],
            'isAccessibleForFree': True}
