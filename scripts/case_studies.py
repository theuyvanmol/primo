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
CASES = [{'slug': 'paddlepod',
  'name': 'PaddlePod',
  'short': 'PaddlePod',
  'sector': 'Swimming, play & café',
  'logo': None,
  'market': 'North East England, UK',
  'live': '',
  'services': ['website-development', 'digital-marketing'],
  'title': 'PaddlePod: Booking Experience Design | PRIMO Group',
  'description': 'PRIMO is designing a digital booking and operational experience for PaddlePod, a swimming, play and café brand in North East England, shaped around '
                 'busy families and the team behind the scenes.',
  'keywords': ['booking system design', 'swimming school booking experience', 'family venue booking', 'PaddlePod'],
  'intro': 'A digital booking and operational experience for a swimming, play and café brand, designed around the needs of busy families and the team behind the scenes.',
  'hero_alt': 'PaddlePod UK branded digital booking experience concept inspired by its indoor swimming pool.',
  'facts': [('Client', 'PaddlePod'), ('Sector', 'Swimming, play & café'), ('Market', 'North East England, UK'), ('Stage', 'Booking system in development')],
  'lead': 'Booking a swimming lesson, a soft play session and a table should feel like one simple visit.',
  'paras': ['PaddlePod brings swimming, indoor play and a café together. Families want to see what is on, choose a venue and activity, and book in a few taps, while the '
            'team needs a clear picture of who is coming.',
            'Our project covers the booking system and back-end design, and the staging of the website while it is in development. The booking steps start with a venue, '
            'then an activity, then one clear next step.',
            'The Swim. Eat. Play. visuals on this page are presentation concepts for the brand. The tablet shown is a booking concept, not a photograph of a deployed '
            'kiosk.'],
  'gallery': [('brand.webp', 'PaddlePod Swim, Eat, Play brand concept showcasing swimming, play and café activities.'),
              ('pool.webp', 'The indoor swimming pool at PaddlePod Killingworth in North Tyneside.'),
              ('play.webp', 'PaddlePod Killingworth indoor soft play area.'),
              ('cafe.webp', 'Food served at PaddlePod’s café.')],
  'feature': None,
  'strip': [],
  'did': ['Booking experience design', 'Booking system and back-end planning', 'Website staging while in development', 'Swim. Eat. Play. brand presentation concepts']},
 {'slug': 'icamp-thailand',
  'name': 'iCamp Thailand',
  'short': 'iCamp Thailand',
  'sector': 'Summer camps & education',
  'logo': None,
  'market': 'Thailand',
  'live': '',
  'services': ['digital-marketing', 'paid-advertising'],
  'title': 'iCamp Thailand: Campaign Strategy & Content | PRIMO',
  'description': 'Campaign strategy and creative content concepts for iCamp Thailand, translating the camp experience into stories about adventure, friendship, play and '
                 'connection.',
  'keywords': ['summer camp marketing Thailand', 'camp campaign creative', 'children camp content strategy', 'iCamp Thailand'],
  'intro': 'Campaign strategy and creative content for iCamp Thailand, translating the camp experience into stories about adventure, friendship, play and connection.',
  'hero_alt': 'Photo-led iCamp Thailand childhood campaign design inspired by a group teamwork exercise.',
  'facts': [('Client', 'iCamp Thailand'), ('Sector', 'Summer camps & education'), ('Market', 'Thailand'), ('Services', 'Campaign strategy, creative content')],
  'lead': 'Parents choose a camp on trust, so the campaign starts with the feeling of a day at camp.',
  'paras': ['iCamp Thailand runs camps for children. The creative idea, Childhood is for living, centres on play, exploring and connecting with others.',
            'The editorial spread and social layouts shown here are campaign concepts. They show how camp photography and a clear line can work together across '
            'print-style and social formats.',
            'Camper photography is from the iCamp archive and shows the camp setting as it is, with group adventures and outdoor challenges.'],
  'gallery': [('spread.webp', 'iCamp Thailand campaign creative about play, exploration and connection.'),
              ('campers.webp', 'Group of iCamp Thailand campers enjoying outdoor activities.'),
              ('rope.webp', 'iCamp Thailand team taking part in an outdoor rope challenge.')],
  'feature': None,
  'strip': [],
  'did': ['Campaign idea and messaging',
          'Editorial and social campaign concepts',
          'Photography selection from the camp archive',
          'Content direction for camp storytelling']},
 {'slug': 'kong-tattoo-care-uk',
  'name': 'KONG Tattoo Care UK',
  'short': 'KONG UK',
  'sector': 'Lifestyle & tattoo care',
  'logo': 'kong-wordmark',
  'market': 'United Kingdom',
  'year_note': '',
  'live': '',
  'services': ['website-development', 'digital-marketing', 'seo-content'],
  'title': 'KONG Tattoo Care UK: Ecommerce & Marketing | PRIMO',
  'description': 'How PRIMO built the KONG Tattoo Care UK ecommerce website, campaign imagery and search-ready product pages for UK tattoo artists and customers.',
  'keywords': ['tattoo aftercare website', 'UK ecommerce design', 'KONG Tattoo Care', 'campaign photography direction'],
  'intro': 'A UK storefront and campaign look for tattoo aftercare, organised around the stage of healing rather than a long product list.',
  'hero_alt': 'KONG Tattoo Care UK studio product campaign with aftercare products and a tattoo artist at work',
  'facts': [('Client', 'KONG Tattoo Care'), ('Sector', 'Tattoo aftercare & lifestyle'), ('Market', 'United Kingdom'), ('Services', 'Website, campaign content, SEO')],
  'lead': 'Tattoo aftercare is bought at a specific moment, so the website had to explain what to use and when.',
  'paras': ['KONG Tattoo Care sells aftercare for new and healed tattoos. A first-time customer and a collector have different questions, so the UK site groups products '
            'by healing stage: cleanse, glow, renew, defend and expert care.',
            'The campaign imagery places each range in a believable tattoo studio setting, with dark, high-contrast lighting that matches the KONG mascot and packaging. '
            'The same visual language runs through the product pages, collection banners and paid social creative.',
            'In-person activity also feeds the brand story. Street-team promotions in Newcastle, scan-to-win giveaways and aftercare sample handouts sit alongside the '
            'online store, so the website and the shopping-centre activity tell one story.'],
  'gallery': [('glide.webp', 'KONG Expert Tattoo Glide in the UK tattoo studio campaign artwork'),
              ('defend-ink.webp', 'KONG Defend Your Ink promotion at a Newcastle shopping centre'),
              ('scan.webp', 'KONG UK scan-to-win promotion beside a Newcastle shopping-centre Christmas tree'),
              ('sun.webp', 'KONG Defend sun protection and campaign photography in the UK case study'),
              ('eldon.webp', 'KONG Tattoo Care street team at Eldon Square, Newcastle'),
              ('renew.webp', 'KONG Renew butter and repair serum in the UK collection campaign')],
  'feature': ('Built for browsing by healing stage',
              'The storefront leads with the question a customer actually has: what do I use today? Collections, product pages and guides follow the same stage-based '
              'structure, which keeps navigation simple and gives search engines clear, descriptive pages to understand.',
              ['Stage-based collections and product pages',
               'Campaign imagery in a consistent studio style',
               'Descriptive titles, headings and image text for search',
               'Mobile layouts for shoppers who arrive from social media'],
              'balm.webp',
              'KONG Glow Tattoo Balm packaging and green label in dark studio campaign photography'),
  'strip': [('desktop.webp', 'KONG UK desktop storefront design showing aftercare collection artwork'),
            ('mobile.webp', 'KONG UK mobile website mockup with the Glow Tattoo Balm product page')],
  'did': ['Website design and build for the UK store',
          'Product range structure and collection pages',
          'Campaign image direction and creative formats',
          'On-page SEO for UK tattoo aftercare searches',
          'Content for in-person promotions and giveaways']},
 {'slug': 'kong-tattoo-care-thailand',
  'name': 'KONG Tattoo Care Thailand',
  'short': 'KONG Thailand',
  'sector': 'Lifestyle & tattoo care',
  'logo': 'kong-mascot',
  'market': 'Thailand',
  'live': '',
  'services': ['website-development', 'digital-marketing', 'paid-advertising'],
  'title': 'KONG Tattoo Care Thailand: Storefront & Content | PRIMO',
  'description': 'PRIMO built the KONG Tattoo Care Thailand storefront and partner-studio content, connecting tattoo studios in Pattaya and beyond with aftercare and '
                 'merchandise.',
  'keywords': ['Thailand ecommerce website', 'tattoo studio partners Pattaya', 'KONG Thailand', 'headless WooCommerce storefront'],
  'intro': 'A Thailand storefront and partner-studio story that connects aftercare, merchandise and the tattoo community.',
  'hero_alt': 'KONG Tattoo Care Thailand studio product campaign with aftercare products in a tattoo studio',
  'facts': [('Client', 'KONG Tattoo Care Thailand'),
            ('Sector', 'Tattoo aftercare, merchandise & community'),
            ('Market', 'Thailand'),
            ('Services', 'Storefront, content, advertising')],
  'lead': 'In Thailand the brand lives in tattoo studios as much as online, so the storefront had to celebrate both.',
  'paras': ['KONG works with tattoo studios and artists across Thailand. We designed a storefront that sits in front of the existing store back end, so products, stock '
            'and orders keep working while customers get a faster, more distinctive shopping experience.',
            'Photography comes from real studio visits, partner shops and community events, mixed with product studio shots and merchandise. That keeps the brand '
            'credible with artists while still reading clearly for first-time buyers.',
            'Content is written for the way people browse in Thailand: mobile first, image led and ready for bilingual copy.'],
  'gallery': [('event.webp', 'KONG Tattoo Care presenting at a tattoo event in Thailand'),
              ('community.webp', 'KONG Tattoo Care’s visit to a partner studio in Thailand'),
              ('artists.webp', 'KONG community members at a Thailand tattoo studio visit'),
              ('neon.webp', 'Close-up of a tattoo session under neon studio lighting in the KONG Thailand case study'),
              ('team.webp', 'Studio team with KONG Tattoo Care products in Thailand'),
              ('kit.webp', 'KONG Thailand tattoo aftercare kit campaign with soap, balm and lotion')],
  'feature': ('A storefront that sits in front of the store',
              'A headless approach keeps the existing WooCommerce back end for products and orders, and replaces the public site with a faster, branded front end. The '
              'result can be developed and improved without disturbing day-to-day store management.',
              ['Branded storefront connected to the existing store',
               'Merchandise and aftercare in one catalogue',
               'Partner studio and community storytelling',
               'Image-led, mobile-first layouts'],
              'hoodie.webp',
              'Black KONG hoodie with the original gorilla brand artwork'),
  'strip': [('defend.webp', 'KONG Thailand Defend hydrating sunscreen packaging in dark studio lighting'),
            ('campaign.webp', 'Tattooed arm beside KONG Thailand aftercare products')],
  'did': ['Storefront design and development',
          'Integration planning with the existing store',
          'Partner studio and community photography direction',
          'Merchandise and aftercare product presentation',
          'Content structure ready for Thai and English copy']},
 {'slug': 'kong-tattoo-care',
  'name': 'KONG Tattoo Care',
  'short': 'KONG Global',
  'sector': 'Lifestyle & tattoo culture',
  'logo': 'kong-wordmark',
  'market': 'Global brand: UK and Thailand',
  'live': '',
  'services': ['website-development', 'digital-marketing', 'seo-content'],
  'title': 'KONG Tattoo Care: Website & Brand Content | PRIMO',
  'description': 'PRIMO designs websites and campaign content for KONG Tattoo Care, a tattoo aftercare brand operating in the UK and Thailand.',
  'keywords': ['tattoo care brand website', 'lifestyle brand design', 'KONG Tattoo Care'],
  'intro': 'One recognisable brand across two markets: the KONG look, adapted for the UK and for Thailand.',
  'hero_alt': 'KONG Tattoo Care UK and Thailand studio brand campaign composition',
  'facts': [('Client', 'KONG Tattoo Care'), ('Sector', 'Lifestyle & tattoo culture'), ('Markets', 'United Kingdom, Thailand'), ('Services', 'Websites, content, SEO')],
  'lead': 'A strong mascot and a clear product system let the same brand feel at home in Newcastle and in Pattaya.',
  'paras': ['KONG Tattoo Care has a recognisable visual language. Our work keeps that identity consistent while allowing each market its own site, imagery and content.',
            'The UK site focuses on stage-based aftercare and campaign photography. The Thailand site focuses on partner studios, merchandise and community. Both are '
            'built to be easy to extend with new products and content.',
            'Explore each market in detail on its own case study.'],
  'gallery': [('uk-balm.webp', 'KONG UK Glow Balm packaging from the shared aftercare identity'),
              ('uk-cleanser.webp', 'KONG UK foam cleanser and Glow Balm in tattoo studio campaign imagery'),
              ('th-artists.webp', 'KONG Thailand team with tattoo studio partners'),
              ('uk-street.webp', 'KONG UK street team promoting tattoo aftercare in Newcastle'),
              ('th-kit.webp', 'KONG Thailand aftercare kit and coordinated product packaging'),
              ('th-glow.webp', 'KONG Thailand Glow Balm on a tattooed arm in campaign photography')],
  'feature': ('Two markets, one system',
              'A shared set of brand rules, product naming and photography style sits behind both websites. New ranges and campaigns can be adapted for either market '
              'without starting again.',
              ['Consistent brand system', 'Market-specific content and imagery', 'Shared product structure', 'Search-ready page templates'],
              'collateral.webp',
              'KONG UK and Thailand aftercare print collateral showing the same brand across both markets'),
  'strip': [],
  'did': ['Brand-consistent web design for two markets', 'Product and collection structure', 'Photography and campaign direction', 'Technical SEO foundations'],
  'more_links': [('kong-tattoo-care-uk', 'KONG Tattoo Care UK'), ('kong-tattoo-care-thailand', 'KONG Tattoo Care Thailand')]},
 {'slug': 'replica-landscapes',
  'name': 'Replica Landscapes',
  'short': 'Replica Landscapes',
  'sector': 'Artificial plants & landscaping',
  'logo': None,
  'market': 'United Kingdom',
  'live': '',
  'services': ['website-development', 'seo-content', 'digital-marketing'],
  'title': 'Replica Landscapes: Ecommerce & SEO Migration | PRIMO',
  'description': 'PRIMO is rebuilding the Replica Landscapes artificial plants and trees catalogue as a fast, search-friendly UK ecommerce website.',
  'keywords': ['artificial plants website', 'ecommerce migration', 'UK landscaping ecommerce', 'product catalogue SEO'],
  'intro': 'Moving a large artificial plants catalogue to a faster site, while keeping every product findable in search.',
  'hero_alt': 'Replica Landscapes artificial greenery interior concept with living wall, olive tree and palms',
  'facts': [('Client', 'Replica Landscapes'),
            ('Sector', 'Artificial plants, trees & living walls'),
            ('Market', 'United Kingdom'),
            ('Services', 'Website build, migration, SEO')],
  'lead': 'A catalogue this size needs clear structure, fast pages and careful handling of existing search visibility.',
  'paras': ['Replica Landscapes supplies artificial trees, living walls, hedging, screening and seasonal greenery. Customers compare sizes, finishes and use cases, so '
            'product pages need to be clear and quick to scan.',
            'We are moving the catalogue away from a restrictive platform to a modern site that we control, exporting products, images and data, and planning redirects '
            'so existing pages keep their search value.',
            'The design lets the products do the talking: large photography, simple filters and straightforward routes to a quote or purchase.'],
  'gallery': [('jungle.webp', 'Replica Landscapes artificial jungle living wall panel'),
              ('olive.webp', 'Replica Landscapes artificial olive tree in a bright room'),
              ('bamboo.webp', 'Replica Landscapes artificial bamboo screen in a rectangular trough'),
              ('areca.webp', 'Replica Landscapes artificial areca palm in a black planter')],
  'feature': ('Structured for search and for shoppers',
              'Category pages, product titles, descriptions and image text are planned before launch, and old URLs are mapped to their new equivalents. That protects '
              'existing visibility and gives search engines a clean structure to crawl.',
              ['Category and product structure planned for search',
               'Redirect plan for existing URLs',
               'Fast, mobile-friendly product pages',
               'Quote and enquiry routes for larger projects'],
              'search.webp',
              'Illustrative search layout showing Replica Landscapes olive trees and living wall panels'),
  'strip': [('homepage.webp', 'Replica Landscapes homepage design concept shown in a browser frame')],
  'did': ['Product and image export from the existing platform',
          'New storefront design and build',
          'URL mapping and redirect planning',
          'Category and product page SEO',
          'Launch checks and handover']},
 {'slug': 'geisha',
  'name': 'Geisha Asia & Fusion',
  'short': 'Geisha',
  'sector': 'Restaurants & hospitality',
  'logo': 'geisha-asia',
  'market': 'North East England, UK',
  'live': '',
  'services': ['website-development', 'digital-marketing', 'paid-advertising'],
  'title': 'Geisha Asia & Fusion: Restaurant Website | PRIMO',
  'description': 'PRIMO designs the Geisha Asia and Geisha Fusion restaurant website, menus, specials and promotions, with an immersive dark design and clear booking '
                 'routes.',
  'keywords': ['restaurant website design', 'Newcastle restaurant marketing', 'Geisha Asia', 'Geisha Fusion'],
  'intro': 'An immersive, dark and elegant restaurant site where menus, specials and bookings are never more than a tap away.',
  'hero_alt': 'Lanterns and blossom in Geisha Asia’s Japanese garden-inspired dining room.',
  'facts': [('Client', 'Geisha Asia & Geisha Fusion'),
            ('Sector', 'Restaurants & hospitality'),
            ('Market', 'North East England'),
            ('Services', 'Website, promotions, advertising')],
  'lead': 'Two venues, two moods, one brand: the website lets guests choose their experience before they enter.',
  'paras': ['Geisha runs two restaurants, Asia and Fusion. The site opens with a simple choice between them, then carries each venue’s own artwork, menus and offers.',
            'Menus are presented clearly for every occasion, including main, drinks, desserts, brunch, Sunday and Christmas, with allergen information easy to find. '
            'Specials such as bottomless brunch, cocktails and daytime offers get their own immersive banners.',
            'The same artwork and colours extend into social stories, posters and gift card promotions so every touchpoint feels like the venue.'],
  'gallery': [('blossom.webp', 'Pink blossom canopy and amber lanterns above the Geisha Fusion dining room'),
              ('brunch.webp', 'Geisha Fusion bottomless brunch campaign artwork with cocktails and a painted face'),
              ('cocktails.webp', 'Geisha Asia cocktail menu banner with four drinks in amber lantern light'),
              ('daytime.webp', 'Geisha Asia daytime menu creative with shared pan-Asian dishes and a painted geisha'),
              ('canopy.webp', 'An overhead view of paper lanterns and cherry blossoms at Geisha'),
              ('mural.webp', 'Geisha Fusion dining room in Newcastle.')],
  'feature': ('Menus, specials and bookings in one place',
              'Guests usually want three things: what is on the menu, what is special right now and how to book. The site puts each of those a tap away, with '
              'promotional banners that can change by season.',
              ['Venue chooser for Asia and Fusion', 'Full menus including allergens', 'Immersive banners for specials', 'Gift card and function enquiries'],
              'site.webp',
              'Geisha Asia and Fusion restaurant website browser mockup'),
  'strip': [],
  'did': ['Venue selector and website design',
          'Menu presentation for every occasion',
          'Specials and promotion banners',
          'Social and paid creative formats',
          'Booking and gift card journeys']},
 {'slug': 'british-learning-centre',
  'name': 'British Learning Centre',
  'short': 'BLC',
  'sector': 'Education',
  'logo': 'blc-lasalle',
  'market': 'Asia & online',
  'live': '',
  'services': ['digital-marketing', 'website-development', 'paid-advertising'],
  'title': 'British Learning Centre: Education Marketing | PRIMO',
  'description': 'PRIMO supports British Learning Centre with parent-focused content, programme pages and advertising, including booklets and winter camp promotion.',
  'keywords': ['education marketing', 'school website', 'learning centre digital marketing', 'Vietnam education marketing'],
  'intro': 'Helping an education brand communicate clearly with parents, from the first question to the next conversation.',
  'hero_alt': 'British Learning Centre education brand and printed collateral design concept.',
  'facts': [('Client', 'British Learning Centre'), ('Sector', 'Education'), ('Market', 'Asia & online'), ('Services', 'Website, content, advertising')],
  'lead': 'A parent’s decision needs useful information, delivered in the right order.',
  'paras': ['Families choosing learning support want to understand subjects, age groups, teaching approach and the next step. The site and campaigns are organised '
            'around those questions.',
            'Recent work includes workbook cover concepts for the programmes area, advertising concepts for enquiries in Bangkok and Pattaya, and winter camp promotion '
            'concepts. Presentations here are design concepts and archived artwork rather than live adverts.',
            'Content, advertising and website pages share one message so each step leads naturally to an enquiry.'],
  'gallery': [('social.webp', 'British Learning Centre Lasalle’s Avenue Bangkok English and maths enquiry campaign mockup.'),
              ('workbooks.webp', 'Conceptual BLC primary workbook cover designs displayed on tablet.'),
              ('camp.webp', 'Illustrative British Learning Centre Pattaya winter camp promotional print and phone concept.'),
              ('adventure.webp', 'British Learning Centre Pattaya Adventure Bay campaign artwork.')],
  'feature': None,
  'strip': [],
  'did': ['Programme and booklets pages', 'Parent-focused content planning', 'Winter camp promotional content', 'Consistent website and campaign messaging']},
 {'slug': 'grand-ho-tram',
  'name': 'The Grand Ho Tram & The Bluffs',
  'short': 'Grand Ho Tram',
  'sector': 'Resort & golf hospitality',
  'logo': 'grand-ho-tram',
  'market': 'Vietnam & international',
  'live': '',
  'services': ['paid-advertising', 'digital-marketing', 'seo-content'],
  'title': 'The Grand Ho Tram & The Bluffs: Marketing | PRIMO',
  'description': 'PRIMO plans destination marketing for The Grand Ho Tram and The Bluffs, connecting resort and golf storytelling with paid media, content and search.',
  'keywords': ['resort marketing Vietnam', 'golf destination marketing', 'hospitality advertising'],
  'intro': 'Destination marketing that connects a resort and golf experience with a clear customer journey.',
  'hero_alt': 'The Bluffs Grand Ho Tram coastal links course in Vietnam.',
  'facts': [('Client', 'The Grand Ho Tram & The Bluffs'),
            ('Sector', 'Resort & golf hospitality'),
            ('Market', 'Vietnam & international'),
            ('Services', 'Advertising, content, SEO')],
  'lead': 'Travel and golf audiences choose an experience as well as a place.',
  'paras': ['A local leisure guest and an international golfer arrive with different questions. Audience planning, language and campaign context reflect those '
            'differences.',
            'We connect creative ideas, paid media and landing pages so each campaign leads somewhere useful, and measurement follows the actions that matter to the '
            'resort.',
            'The photography on this page is official resort and course photography, shown to illustrate the destination the campaign planning is built around.'],
  'gallery': [('suite.webp', 'Guest suite interior at The Grand Ho Tram.'),
              ('corner.webp', 'A deluxe corner room at The Grand Ho Tram resort'),
              ('hole18.webp', 'Dunes and fairway at the eighteenth hole at The Bluffs Grand Ho Tram')],
  'feature': None,
  'strip': [],
  'did': ['Audience and market planning', 'Paid media planning', 'Destination content and landing pages', 'Search and measurement foundations']},
 {'slug': 'lakeside-property-pattaya',
  'name': 'Lakeside Property Pattaya',
  'short': 'Lakeside Property',
  'sector': 'Property',
  'logo': None,
  'market': 'Pattaya, Thailand',
  'live': '',
  'services': ['digital-marketing', 'seo-content'],
  'title': 'Lakeside Property Pattaya: Property Marketing | PRIMO',
  'description': 'Photo-led marketing concepts for Lakeside Property Pattaya, showing how pool villa photography can work across social posts and a listing portfolio.',
  'keywords': ['Pattaya property marketing', 'pool villa social content', 'real estate content design'],
  'intro': 'Photo-led marketing concepts that show Pattaya pool villas at their best across social content and a listing portfolio.',
  'hero_alt': 'Photo-led Lakeside Property pool villa promotional design concept.',
  'facts': [('Client', 'Lakeside Property Pattaya'), ('Sector', 'Property'), ('Market', 'Pattaya, Thailand'), ('Services', 'Content and campaign concepts')],
  'lead': 'Property buyers decide with their eyes first, so the concept lets the photography lead.',
  'paras': ['Lakeside Property Pattaya promotes pool villas near Pattaya. The concepts here put large property photography first, with short, clear text and one next '
            'step.',
            'The social post and the listing portfolio board show how one set of photography can be arranged for a phone feed or for a more detailed overview.',
            'These are presentation concepts. They do not show current listings, availability or prices.'],
  'gallery': [('social.webp', 'Illustrative Lakeside Property Pattaya pool villa social content shown on a phone.'),
              ('portfolio.webp', 'Reference-based Lakeside Property Pattaya driveway and pool imagery in a portfolio board.')],
  'feature': None,
  'strip': [],
  'did': ['Photo-led campaign concept', 'Social post layouts', 'Listing portfolio presentation']},
 {'slug': 'nathalie-winters',
  'name': 'Nathalie Winters',
  'short': 'Nathalie Winters',
  'sector': 'Wellbeing & psychotherapy',
  'logo': None,
  'market': 'United Kingdom',
  'live': '',
  'services': ['digital-marketing'],
  'title': 'Nathalie Winters: Brand & Print Concepts | PRIMO',
  'description': 'Brand, print and social content concepts for Nathalie Winters, a psychotherapy practice, with calm layouts for brochures, service menus and reflection '
                 'posts.',
  'keywords': ['psychotherapy branding', 'wellbeing brand design', 'print and social design'],
  'intro': 'Calm brand, print and social concepts for a psychotherapy practice.',
  'hero_alt': 'Nathalie Winters psychotherapy brochure and business card design concept.',
  'facts': [('Client', 'Nathalie Winters'), ('Sector', 'Wellbeing & psychotherapy'), ('Market', 'United Kingdom'), ('Services', 'Brand, print and social concepts')],
  'lead': 'People looking for therapy need warmth and clarity before anything else.',
  'paras': ['The concepts for Nathalie Winters use soft colour, generous space and plain language, so a brochure, a service menu and a social post all feel like the '
            'same quiet voice.',
            'Archived design proofs show the print work, and a social concept shows how a reflection-themed post could look on a phone.',
            'The pages show design only. They do not include client photography, treatment claims or outcomes.'],
  'gallery': [('brochure.webp', 'Archived Nathalie Winters psychotherapy brochure design.'),
              ('menu.webp', 'Archived Nathalie Winters wellness service menu design.'),
              ('social.webp', 'Nathalie Winters reference-based reflection-themed social content mockup on phone.')],
  'feature': None,
  'strip': [],
  'did': ['Brochure and business card design', 'Service menu design', 'Reflection-themed social content concepts']},
 {'slug': 'incruises-independent-partner',
  'name': 'inCruises Independent Partner',
  'short': 'inCruises Partner',
  'sector': 'Travel content',
  'logo': None,
  'market': 'Online',
  'live': '',
  'services': ['digital-marketing', 'seo-content'],
  'title': 'inCruises Partner: Travel Content Concepts | PRIMO',
  'description': 'Travel content concepts for an independent cruise partner, covering editorial campaign imagery, short video stories and travel guide layouts.',
  'keywords': ['travel content marketing', 'cruise travel content', 'independent partner content'],
  'intro': 'Editorial travel content concepts for an independent partner: campaign imagery, short video and guide layouts.',
  'hero_alt': 'Illustrative sea voyage editorial for an inCruises Independent Partner content campaign.',
  'facts': [('Client', 'inCruises Independent Partner'), ('Sector', 'Travel content'), ('Market', 'Online'), ('Services', 'Content concepts')],
  'lead': 'Travel content works when it makes people picture the trip.',
  'paras': ['These concepts are made for an independent partner and use neutral editorial imagery, not corporate branding.',
            'An editorial campaign image sets the mood, a short video story shows a sunrise at sea on a phone, and a guide layout shows how coastal scenery and local '
            'life can share a page.',
            'They illustrate content direction only and do not show real trips, promotions or results.'],
  'gallery': [('video.webp', 'Illustrative short-form travel video concept of a sunrise at sea on a phone.'),
              ('guide.webp', 'Illustrative travel guide content layout showcasing coastal scenery and local-life photography.')],
  'feature': None,
  'strip': [],
  'did': ['Editorial campaign concept', 'Short-form video story concept', 'Travel guide layout concept']}]
for _c in CASES:
    _c.setdefault('origin', 'primo')
    _c.setdefault('region', 'featured')
from uk_cases import UK_CASES
CASES = CASES + UK_CASES
BYSLUG = {c['slug']: c for c in CASES}
LOGO_BG = {}


def _img(prefix, slug, f, alt, lazy=True, cls=''):
    w, h = SIZES.get(slug + '/' + f, (1100, 825))
    return ('<img src="%sassets/work/%s/%s" alt="%s" width="%d" height="%d"%s%s>' %
            (prefix, slug, f, esc(alt, quote=True), w, h, ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"', (' class="%s"' % cls) if cls else ''))


def _tall(slug, f):
    w, h = SIZES.get(slug + '/' + f, (1100, 825))
    return h > w * 1.25


def _browser(prefix, slug, f, alt, lazy=True):
    src = '%sassets/work/%s/%s' % (prefix, slug, f)
    return ('<figure class="cs-browser"><div class="cs-browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>%s</span></div>'
            '<button type="button" class="cs-browser-view" data-zoom="%s" aria-label="Open larger preview of %s">%s</button>'
            '<figcaption>Scroll the preview, or click to zoom</figcaption></figure>' %
            (esc(c_name_from_alt(alt)), src, esc(alt, quote=True), _img(prefix, slug, f, alt, lazy=lazy)))


def c_name_from_alt(alt):
    return (alt or 'Website preview').split(' project image')[0].split(' UK portfolio')[0]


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
    visual_cls = ' cs-visual' if c.get('visual') else ''
    out = ['<article class="cs%s">' % visual_cls,
           '<header class="cs-hero%s">%s<div class="cs-hero-in wrap">%s<p class="cs-kicker">%s</p><h1>%s</h1><p class="cs-sub">%s</p></div></header>' % (visual_cls, hero, crumb, esc(c['sector'].upper()), esc(c['name']), esc(c['intro'])),
           '<section class="cs-facts"><div class="wrap"><dl>%s</dl></div></section>' % facts,
           '<section class="cs-intro"><div class="wrap cs-r"><h2 class="cs-lead">%s</h2><div class="cs-copy">%s</div></div></section>' % (esc(c['lead']), paras)]
    g = c['gallery']
    uk_tall = c.get('origin') == 'uk' and ((hero_img and _tall(slug, 'hero.webp')) or any(_tall(slug, f) for f, _ in g))
    if uk_tall:
        shots = []
        if hero_img and _tall(slug, 'hero.webp'):
            shots.append(_browser(prefix, slug, 'hero.webp', c['hero_alt'], lazy=False))
        for f, a in g[:6]:
            shots.append(_browser(prefix, slug, f, a) if _tall(slug, f) else '<figure class="cs-m cs-r">%s</figure>' % _img(prefix, slug, f, a))
        side = ('<aside class="cs-preview-side"><p class="cs-kicker">PROJECT SUMMARY</p><h2>%s</h2><p>%s · %s</p>'
                '<ul class="cs-points">%s</ul><a class="page-cta" href="%scontact/">Discuss your project ↗</a></aside>' %
                (esc(c['name']), esc(c['sector']), esc(c['market']), ''.join('<li>%s</li>' % esc(p) for p in c['did'][:6]), prefix))
        out.append('<section class="cs-preview"><div class="wrap cs-preview-grid"><div class="cs-preview-shots">%s</div>%s</div></section>' % (''.join(shots), side))
    elif g:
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
    # more work: keep related projects in the same collection first
    origin = c.get('origin', 'primo')
    same = [x for x in CASES if x['slug'] != slug and x.get('origin', 'primo') == origin]
    other = [x for x in CASES if x['slug'] != slug and x.get('origin', 'primo') != origin]
    more = (same + other)[:6]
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
