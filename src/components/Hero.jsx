(function () {
  const { SITE_CONFIG } = window.CONRAD_EXPRESS_DATA;
  const { StarIcon } = window;
  const getImageProps = window.CONRAD_EXPRESS_ASSETS?.getImageProps || ((src) => ({ src }));

/* ── HERO ── */
/* ── HERO BACKGROUND ──
   Drop your photo into brand-images/ and set the path below.
   Recommended size: 2560 × 1440 px (16:9), JPG, ≤ 600 KB.
   The image is rendered object-fit:cover so it always fills the full-screen
   hero; keep the key subject toward the LEFT/CENTER half (the right side is
   covered by the headline + a controlled scrim for legibility). */
const HERO_BG = SITE_CONFIG.heroBackground || 'brand-images/Section_Hero.jpg';

function Hero({ c, gold, navy, layout }) {
  const isDark = layout === 'dark';
  const sameDayPackage = c.packages.items.find((pkg) => pkg.name === 'Same Day') || c.packages.items[0];
  const startingPrice = sameDayPackage?.price || c.pricing.price;
  const lineUrl = SITE_CONFIG.contact.lineUrl;
  const usesMarketingHeroTitle = c.hero.title !== 'Conrad\nExpress';
  const lineGreen = '#06C755';
  const lineGreenHover = '#05b84f';

  return (
    <section id="hero" style={{
      height:'100vh', minHeight:'640px',
      background: isDark
        ? `linear-gradient(150deg, ${navy} 0%, #0b1a31 55%, #162440 100%)`
        : 'linear-gradient(150deg, #f9f6f0 0%, #f0ebe0 100%)',
      position:'relative', overflow:'hidden',
    }}>

      <style>{`
        @keyframes heroFadeUp {
          from { opacity:0; transform:translateY(22px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes lineGrow { from{transform:scaleX(0);opacity:0} to{transform:scaleX(1);opacity:0.7} }
        .h1{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 0ms both}
        .h2{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 20ms both}
        .h3{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 40ms both}
        .h4{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 60ms both}
        .h5{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 80ms both}
        .h6{animation:heroFadeUp .25s cubic-bezier(.16,1,.3,1) 100ms both}
        .hl{width:48px;transform-origin:left center;animation:lineGrow .25s cubic-bezier(.16,1,.3,1) 40ms both}
        .hero-sub{
          font-size:30px;
          line-height:1.32;
          letter-spacing:0;
        }
        #hero .hero-title-marketing{
          font-family:Jost, sans-serif !important;
          font-size:clamp(42px, 4vw, 62px) !important;
          line-height:1.16 !important;
          font-weight:700 !important;
          letter-spacing:0.012em !important;
          width:min(900px, calc(100vw - 170px));
          max-width:none;
          white-space:pre !important;
        }
        #hero .hero-title-marketing:lang(th){
          white-space:pre-line !important;
        }
        @media (max-width:1024px){
          #hero .hero-title-marketing{
            font-size:clamp(34px, 5.2vw, 52px) !important;
            width:min(760px, calc(100vw - 120px));
          }
        }
        @media (min-width:768px){
          #hero .hero-title-marketing:lang(th){
            width:min(970px, calc(100vw - 120px));
          }
        }
        @media (max-width:767px){
          #hero .hero-title-marketing{
            font-size:clamp(30px, 9.4vw, 44px) !important;
            line-height:1.22 !important;
            width:min(100%, calc(100vw - 44px));
            max-width:100%;
            white-space:pre-line !important;
          }
          .hero-sub{
            font-size:23px;
            line-height:1.38;
          }
          .hero-price-card{
            width:auto !important;
            min-width:0 !important;
            padding:0 !important;
          }
          .hero-price-amount{
            font-size:46px !important;
          }
          .hero-price-unit{
            font-size:11.5px !important;
            padding-bottom:8px !important;
          }
        }
        @media (max-width:360px){
          #hero .hero-title-marketing:lang(th){
            font-size:clamp(26px, 8.2vw, 30px) !important;
          }
        }
        .hero-price-card::before{
          content:none;
        }
        .hero-price-card::after{
          content:none;
        }
      `}</style>

      {/* ── BACKGROUND IMAGE (swap HERO_BG above to replace) ── */}
      <div style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1 }}>
        {HERO_BG ? (
          <img {...getImageProps(HERO_BG, '100vw')} alt="" loading="eager" fetchPriority="high" decoding="async" style={{
            width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center center',
            display:'block',
            transform:'scaleX(-1)',
          }} />
        ) : (
          <div style={{
            width:'100%', height:'100%', background:'#13203a',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'16px',
            position:'relative', overflow:'hidden',
          }}>
            {/* stripe texture */}
            <div style={{ position:'absolute', inset:0,
              backgroundImage:'repeating-linear-gradient(45deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 14px)' }} />
            <svg width="40" height="40" viewBox="0 0 32 32" fill="none" style={{ opacity:0.3, position:'relative' }}>
              <rect x="2" y="6" width="28" height="20" rx="2" stroke="#e2b56f" strokeWidth="1.4"/>
              <circle cx="16" cy="16" r="5" stroke="#e2b56f" strokeWidth="1.4"/>
              <circle cx="24" cy="10" r="1.5" fill="#e2b56f" opacity="0.6"/>
            </svg>
            <span style={{ fontSize:'11px', letterSpacing:'0.28em', color:'rgba(226,181,111,0.7)', fontFamily:'Jost', position:'relative' }}>
              HERO BACKGROUND IMAGE
            </span>
            <span style={{ fontSize:'10px', letterSpacing:'0.16em', color:'rgba(226,181,111,0.42)', fontFamily:'Jost', position:'relative' }}>
              2560 × 1440 px · 16:9 · JPG
            </span>
          </div>
        )}
      </div>

      {/* SCRIM — keeps the headline legible over any photo */}
      <div style={{ position:'absolute', inset:0, zIndex:2, pointerEvents:'none',
        background: isDark
          ? `linear-gradient(90deg, ${navy}f7 0%, ${navy}e0 26%, ${navy}80 48%, ${navy}1a 66%, transparent 80%),
             linear-gradient(to top, ${navy}cc 0%, transparent 32%)`
          : `linear-gradient(90deg, #f9f6f0f2 0%, #f9f6f0c8 30%, #f9f6f060 52%, transparent 76%)`
      }} />

      {/* VERTICAL RULE */}
      <div style={{ position:'absolute', left:'48px', top:'22%', bottom:'22%', zIndex:4,
        width:'1px', background:'linear-gradient(to bottom, transparent, rgba(226,181,111,0.36), transparent)',
        pointerEvents:'none',
      }} />

      {/* ── TEXT CONTENT ── */}
      <div className="hero-content" style={{
        position:'absolute', top:0, left:0, bottom:0,
        width:'min(640px, 55%)', zIndex:5,
        display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'flex-start',
        padding:'120px 56px 80px 96px',
        textAlign:'left',
      }}>
        {c.hero.eyebrow && (
          <div className="h1" style={{ display:'flex', alignItems:'center', justifyContent:'flex-start', gap:'14px', marginBottom:'24px' }}>
            <StarIcon size={12} color='#e2b56f' />
            <span style={{ fontSize:'10px', letterSpacing:'0.28em', color:'#e2b56f', fontFamily:'Jost', fontWeight:400 }}>
              {c.hero.eyebrow.toUpperCase()}
            </span>
          </div>
        )}

        <h1 className={`h2 ${usesMarketingHeroTitle ? 'hero-title-marketing' : ''}`} style={{
          fontFamily: usesMarketingHeroTitle ? 'Jost, sans-serif' : 'Cormorant Garamond, serif',
          fontSize: usesMarketingHeroTitle ? 'clamp(42px, 4vw, 62px)' : 'clamp(58px, 6vw, 100px)',
          lineHeight: usesMarketingHeroTitle ? 1.16 : 0.9,
          fontWeight: usesMarketingHeroTitle ? 700 : 300,
          color: isDark ? '#ffffff' : navy,
          marginBottom:'26px', letterSpacing: usesMarketingHeroTitle ? '0.012em' : '-0.02em', whiteSpace: usesMarketingHeroTitle ? 'pre' : 'pre-line',
          textShadow: isDark ? '0 3px 18px rgba(0,0,0,0.42), 0 0 42px rgba(226,181,111,0.12)' : 'none',
        }}>{c.hero.title}</h1>

        <div className="hl" style={{ height:'1px', background:'#e2b56f', marginBottom:'22px', alignSelf:'flex-start' }} />

        {c.hero.sub && (
          <p className="h3 hero-sub" style={{
            color: isDark ? '#fff5dd' : navy,
            maxWidth:'620px', fontFamily:'Jost', fontWeight:600, whiteSpace:'pre-line', marginBottom:'36px',
            textShadow: isDark ? '0 3px 20px rgba(0,0,0,0.55)' : 'none',
          }}>{c.hero.sub}</p>
        )}

        <div className="h4" style={{ display:'flex', gap:'14px', alignItems:'center', justifyContent:'flex-start', marginBottom:'44px', flexWrap:'wrap' }}>
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" data-cta="hero" style={{
            background:lineGreen, color:'#fff',
            width:'200px', boxSizing:'border-box', textAlign:'center',
            padding:'13px 28px', fontSize:'11px', letterSpacing:'0.14em',
            textDecoration:'none', fontFamily:'Jost', fontWeight:500, transition:'all 0.25s',
            boxShadow:'0 10px 26px rgba(6,199,85,0.28)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background=lineGreenHover; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 30px rgba(6,199,85,0.36)'; }}
          onMouseLeave={e => { e.currentTarget.style.background=lineGreen; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 10px 26px rgba(6,199,85,0.28)'; }}
          >{c.hero.cta1.toUpperCase()}</a>
          <a href="#services" style={{
            color: isDark ? 'rgba(255,255,255,0.68)' : navy,
            fontSize:'11px', letterSpacing:'0.14em', textDecoration:'none',
            fontFamily:'Jost', fontWeight:400,
            display:'flex', alignItems:'center', gap:'10px', transition:'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color='#e2b56f'}
          onMouseLeave={e => e.currentTarget.style.color= isDark ? 'rgba(255,255,255,0.68)' : navy}
          >
            {c.hero.cta2.toUpperCase()}
            <span style={{ display:'inline-block', width:'22px', height:'1px', background:'currentColor' }}></span>
          </a>
        </div>

        <div className="h5" style={{
          display:'flex', gap:'20px', flexWrap:'wrap',
          justifyContent:'flex-start',
          borderTop:'1px solid rgba(226,181,111,0.14)', paddingTop:'22px', marginBottom:'18px',
        }}>
          {c.trust.map((t, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:'7px' }}>
              <StarIcon size={7} color='#e2b56f' />
              <span style={{ fontSize:'9.5px', letterSpacing:'0.11em', color: isDark ? 'rgba(255,255,255,0.52)' : 'rgba(15,30,53,0.45)', fontFamily:'Jost' }}>
                {t.toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        <div className="h6 hero-price-card" style={{
          display:'inline-flex',
          flexDirection:'row',
          alignItems:'flex-start',
          padding:0,
          background:'transparent',
          border:'none',
          borderRadius:0,
          boxShadow:'none',
          maxWidth:'min(100%, 460px)',
          minWidth:0,
          boxSizing:'border-box',
          position:'relative', overflow:'visible',
          transform:'translateY(-2px)',
        }}>
          <div style={{ position:'relative', zIndex:1, width:'auto' }}>
            <div style={{
              display:'flex', alignItems:'flex-end', justifyContent:'flex-start', gap:'10px',
              whiteSpace:'nowrap',
            }}>
              <span style={{
                paddingBottom:'10px',
                fontSize:'13px',
                letterSpacing:'0.08em',
                color:'#e2b56f',
                fontFamily:'Jost', fontWeight:700,
                textShadow:'0 2px 12px rgba(0,0,0,0.42), 0 0 18px rgba(226,181,111,0.16)',
              }}>
                {c.pricing.label.toUpperCase()}
              </span>
              <span className="hero-price-amount" style={{
                display:'inline-block',
                fontFamily:'Cormorant Garamond, serif', fontSize:'62px', fontWeight:700,
                lineHeight:1,
                paddingBottom:'2px',
                letterSpacing:'0',
                background:'linear-gradient(180deg, #fff2bf 0%, #e2b56f 46%, #9f641e 100%)',
                WebkitBackgroundClip:'text',
                backgroundClip:'text',
                color:'transparent',
                textShadow:'0 4px 20px rgba(0,0,0,0.45), 0 0 24px rgba(226,181,111,0.16)',
              }}>
                {startingPrice}
              </span>
              <span className="hero-price-unit" style={{
                paddingBottom:'10px',
                fontSize:'14px',
                color:'#e2b56f',
                fontFamily:'Jost', fontWeight:700,
                letterSpacing:'0.045em',
                whiteSpace:'nowrap',
                textShadow:'0 2px 12px rgba(0,0,0,0.42), 0 0 18px rgba(226,181,111,0.14)',
              }}>
                {c.pricing.unit}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="hero-aside" style={{ position:'absolute', bottom:'32px', left:'96px', zIndex:5, display:'flex', alignItems:'center', gap:'10px', pointerEvents:'none' }}>
        <div style={{ width:'1px', height:'36px', background:'linear-gradient(to bottom, transparent, rgba(226,181,111,0.8))', opacity:0.7 }} />
        <span style={{ fontSize:'9px', letterSpacing:'0.25em', color:'rgba(226,181,111,0.5)', fontFamily:'Jost' }}>SCROLL</span>
      </div>
    </section>
  );
}


  window.Hero = Hero;
})();
