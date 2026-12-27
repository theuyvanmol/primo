"""Service picker + qualifying questions that replaces the contact form.

The page HTML is generated here; behaviour lives in assets/quote.js and delivery in api/quote.js.
No prices are shown: PRIMO scopes projects individually, so the flow collects what is needed to quote.
"""
from html import escape as esc

SERVICES = [
 ('website-development', 'Website design & development', 'A new site, a rebuild, an online shop or a booking system.', ['Design and build','Mobile-first pages','SEO foundations']),
 ('digital-marketing', 'Digital marketing', 'Social media, content and campaigns that work towards one goal.', ['Channel plan','Content direction','Reporting']),
 ('seo-content', 'SEO & content', 'Be found in the UK, Thailand or Vietnam by the right people.', ['Search plan','Page copy','Technical fixes']),
 ('paid-advertising', 'Paid advertising', 'Google and Meta campaigns tied to enquiries and bookings.', ['Campaign set-up','Creative','Conversion tracking']),
 ('ai-automation', 'AI & automation', 'Quicker replies, bookings and reporting with people in control.', ['Workflow review','Assistants','Integrations']),
 ('connected-plan', 'A connected marketing plan', 'Strategy that joins your website, content and advertising.', ['Discovery','Roadmap','Ongoing support']),
]

FOLLOW = {
 'website-development': ('For your website, what do you need?', ['A new website','Redesign of my current site','Online shop','Booking or enquiry system']),
 'digital-marketing': ('For digital marketing, what is the main goal?', ['More enquiries or bookings','Brand awareness','Social media content','Not sure yet']),
 'seo-content': ('For SEO, where do you want to be found?', ['United Kingdom','Thailand','Vietnam','More than one market']),
 'paid-advertising': ('For advertising, which platforms?', ['Google','Meta (Facebook & Instagram)','Both','Not sure yet']),
 'ai-automation': ('For AI and automation, what would help most?', ['Customer replies','Bookings and enquiries','Reporting','Not sure yet']),
}

BUSINESS = ['Restaurant, bar or hospitality','Retail or ecommerce','Education or training','Health, beauty or lifestyle','Property, resort or travel','Professional services','Something else']
MARKETS = ['United Kingdom','Thailand','Vietnam','Elsewhere']
STAGE = ['Starting something new','Established, with a website','Established, need a rebuild']
BUDGET = {'GBP': ['Under £1,000','£1,000 – £3,000','£3,000 – £7,500','£7,500 +','Not sure yet'],
          'THB': ['Under ฿40,000','฿40,000 – ฿120,000','฿120,000 – ฿300,000','฿300,000 +','Not sure yet']}
TIMELINE = ['As soon as possible','Within 1–3 months','Later this year','Just exploring']
CONTACT_VIA = ['Email','Phone call','WhatsApp']


def _chips(name, items, multi=False, cls=''):
    t = 'checkbox' if multi else 'radio'
    return '<div class="qf-chips %s" role="%s">%s</div>' % (cls, 'group' if multi else 'radiogroup', ''.join(
        '<label class="qf-chip"><input type="%s" name="%s" value="%s"><span>%s</span></label>' % (t, name, esc(i, quote=True), esc(i)) for i in items))


def build(email):
    cards = ''.join(
        '<label class="qf-card"><input type="checkbox" name="service" value="%s" data-label="%s"><span class="qf-card-in"><span class="qf-tick" aria-hidden="true"></span><strong>%s</strong><em>%s</em><span class="qf-tags">%s</span></span></label>'
        % (slug, esc(name, quote=True), esc(name), esc(desc), ''.join('<i>%s</i>' % esc(t) for t in tags)) for slug, name, desc, tags in SERVICES)
    follow = ''.join(
        '<fieldset class="qf-follow" data-for="%s" hidden><legend>%s</legend>%s</fieldset>' % (slug, esc(q), _chips('f_' + slug, opts)) for slug, (q, opts) in FOLLOW.items())
    budget = ''.join(
        '<div class="qf-chips qf-budget" data-cur="%s" role="radiogroup"%s>%s</div>' % (cur, '' if cur == 'GBP' else ' hidden',
            ''.join('<label class="qf-chip"><input type="radio" name="budget_%s" value="%d"><span>%s</span></label>' % (cur, i, esc(l)) for i, l in enumerate(ls)))
        for cur, ls in BUDGET.items())
    return '''<div class="qf" id="qf" data-endpoint="/api/quote" data-fallback="%(mail)s">
<div class="qf-main">
<div class="qf-progress" aria-label="Progress"><p><span id="qfStepLabel">Step 1 of 4</span></p><ol id="qfSteps"><li class="on">Services</li><li>Your project</li><li>Scope</li><li>Your details</li></ol><div class="qf-bar"><i id="qfBar"></i></div></div>
<form id="qfForm" novalidate autocomplete="on">
<section class="qf-step on" data-step="1" aria-labelledby="qf-h1"><h2 id="qf-h1">What would you like help with?</h2><p class="qf-help">Choose one or more. You can change your mind at any point.</p><div class="qf-cards">%(cards)s</div></section>
<section class="qf-step" data-step="2" aria-labelledby="qf-h2" hidden><h2 id="qf-h2">Tell us about your business</h2>
<fieldset><legend>What kind of business is it?</legend>%(biz)s</fieldset>
<fieldset><legend>Which markets do you want to reach? <small>Select all that apply</small></legend>%(markets)s</fieldset>
<fieldset><legend>Where are you now?</legend>%(stage)s</fieldset>
<div id="qfFollow">%(follow)s</div></section>
<section class="qf-step" data-step="3" aria-labelledby="qf-h3" hidden><h2 id="qf-h3">Scope and timing</h2>
<fieldset><legend>Approximate budget <span class="qf-cur" role="group" aria-label="Currency"><button type="button" data-cur="GBP" class="on">£ GBP</button><button type="button" data-cur="THB">฿ THB</button></span></legend>%(budget)s<p class="qf-note">An estimate is fine. It only helps us suggest the right scope.</p></fieldset>
<fieldset><legend>When would you like to start?</legend>%(timeline)s</fieldset>
<label class="qf-field">Current website or social page <small>optional</small><input name="url" inputmode="url" autocomplete="url" maxlength="200" placeholder="www.example.com"></label>
<label class="qf-field">Anything we should know? <small>optional</small><textarea name="notes" maxlength="2000" rows="4"></textarea></label></section>
<section class="qf-step" data-step="4" aria-labelledby="qf-h4" hidden><h2 id="qf-h4">Where should we send your plan?</h2><p class="qf-help">We reply personally, usually within one working day.</p>
<div class="qf-two"><label class="qf-field">Your name<input name="name" required autocomplete="name" maxlength="120"></label>
<label class="qf-field">Business name<input name="business" required autocomplete="organization" maxlength="160"></label>
<label class="qf-field">Email<input type="email" name="email" required autocomplete="email" maxlength="254"></label>
<label class="qf-field">Phone <small>include country code</small><input type="tel" name="phone" required autocomplete="tel" maxlength="30" placeholder="+44 7700 900000"></label></div>
<fieldset><legend>Best way to reach you</legend>%(via)s</fieldset>
<div class="qf-hp" aria-hidden="true"><label>Leave this empty<input name="hp" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="utm_source" value=""><input type="hidden" name="utm_medium" value=""><input type="hidden" name="utm_campaign" value=""><input type="hidden" name="utm_content" value=""><input type="hidden" name="utm_term" value="">
<label class="qf-check"><input type="checkbox" name="marketing" value="yes"><span>Send me occasional news, offers and insights from PRIMO Group. I can unsubscribe at any time.</span></label>
<p class="qf-note">We only use your details to reply to this enquiry, and to send marketing emails if you tick the box.</p></section>
<p class="qf-error" id="qfError" role="alert" aria-live="assertive"></p>
<div class="qf-nav"><button type="button" class="qf-back" id="qfBack" hidden>← Back</button><button type="button" class="qf-next page-cta" id="qfNext">Continue →</button></div>
</form>
<div class="qf-done" id="qfDone" hidden tabindex="-1"><h2>Thank you, <span id="qfDoneName"></span>.</h2><p>Your enquiry is with the PRIMO team. We will review your answers and reply to <strong id="qfDoneMail"></strong> with next steps, usually within one working day.</p><ul id="qfDoneList"></ul><p><a class="page-secondary" href="/work/">See our work ↗</a></p></div>
</div>
<aside class="qf-sum" aria-label="Your selection"><h3>Your selection</h3><ul id="qfSumList"><li class="qf-empty">Nothing selected yet.</li></ul><dl id="qfSumMeta"></dl>
<div class="qf-next-up"><h4>What happens next</h4><ol><li>We read your answers.</li><li>We reply with questions or a suggested scope.</li><li>You decide if it feels right. No commitment.</li></ol></div></aside>
</div>''' % dict(mail=esc(email, quote=True), cards=cards, follow=follow, biz=_chips('business_type', BUSINESS, cls='wide'), markets=_chips('markets', MARKETS, True),
                stage=_chips('stage', STAGE), budget=budget, timeline=_chips('timeline', TIMELINE), via=_chips('via', CONTACT_VIA))
