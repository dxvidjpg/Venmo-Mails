const featureSections = [
  {
    title: "All it takes is their phone number.",
    body: "Send and receive payments with PayPal users in 90 countries. Just search for their phone number right in the Venmo app, and know you&apos;re paying exactly who you want.",
    imageSrc: "https://c.animaapp.com/7bitgHh2/img/image-1.svg",
    imageAlt: "Venmo app example showing phone number search for payments",
    imageHeightClass: "h-[340px]",
    reverse: false,
    sectionClass:
      "flex flex-col w-[640px] items-start px-12 py-4 relative flex-[0_0_auto] bg-white",
    textColorClass: "text-venmo-brand-colors-black-duplicate",
    paragraphFontClass:
      "font-body-body font-[number:var(--body-body-font-weight)] text-[length:var(--body-body-font-size)] tracking-[var(--body-body-letter-spacing)] leading-[var(--body-body-line-height)] [font-style:var(--body-body-font-style)]",
    bodyPaddingClass: "px-0 py-[11px]",
    topSpacer: (
      <div
        className="w-full relative min-w-[260px] max-w-[544px] h-8 opacity-50"
        aria-hidden="true"
      />
    ),
    bottomSpacer: (
      <div
        className="relative min-w-[260px] max-w-[544px] w-full h-8"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Send easy. Stay secure.",
    body: "Whether you&apos;re sending across the table or across the globe, we help keep your account secure 24/7 with encryption and fraud prevention tools.",
    imageSrc: "https://c.animaapp.com/7bitgHh2/img/image-1-1@2x.png",
    imageAlt: "Person holding a phone illustrating secure money transfers",
    imageHeightClass: "h-[260px]",
    reverse: true,
    sectionClass:
      "flex-col bg-white flex w-[640px] items-start pt-0 pb-4 px-12 relative flex-[0_0_auto]",
    textColorClass: "text-venmo-brand-colors-black-duplicate",
    paragraphFontClass:
      "font-body-body font-[number:var(--body-body-font-weight)] text-[length:var(--body-body-font-size)] tracking-[var(--body-body-letter-spacing)] leading-[var(--body-body-line-height)] [font-style:var(--body-body-font-style)]",
    bodyPaddingClass: "pl-0 pr-2.5 py-[11px]",
    topSpacer: null,
    bottomSpacer: (
      <div
        className="relative min-w-[260px] max-w-[544px] w-full h-8"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Zero fees, even abroad.",
    body: "For a limited time, the international transaction fee is $0. Send payments to PayPal users in 90 countries for less, through June 2026.*",
    imageSrc: "https://c.animaapp.com/7bitgHh2/img/image-1-2.svg",
    imageAlt: "International payment illustration with zero fees abroad",
    imageHeightClass: "h-[260px]",
    reverse: false,
    sectionClass:
      "flex-wrap gap-[0px_0px] bg-[#deefff] flex w-[640px] items-start pt-0 pb-4 px-12 relative flex-[0_0_auto]",
    textColorClass: "text-black",
    paragraphFontClass:
      "font-body-r font-[number:var(--body-r-font-weight)] text-[length:var(--body-r-font-size)] tracking-[var(--body-r-letter-spacing)] leading-[var(--body-r-line-height)] [font-style:var(--body-r-font-style)]",
    bodyPaddingClass: "pl-0 pr-2.5 py-[11px]",
    topSpacer: (
      <div
        className="flex-1 grow relative min-w-[260px] max-w-[544px] h-8 opacity-50"
        aria-hidden="true"
      />
    ),
    bottomSpacer: (
      <div
        className="flex-1 min-w-[260px] max-w-[544px] grow relative h-8"
        aria-hidden="true"
      />
    ),
  },
];

const socialLinks = [
  {
    type: "link",
    content: (
      <a
        className="absolute w-full h-full top-0 left-0 [font-family:'Arial-Regular',Helvetica] font-normal text-color-tokens-in-text-link text-[11px] tracking-[0] leading-[16.5px] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
        href="https://help.venmo.com/hc/en-us"
        rel="noopener noreferrer"
        target="_blank"
      >
        Help Center
      </a>
    ),
    className: "relative w-[59px] h-[17px]",
  },
  {
    type: "icon",
    content: (
      <a
        href="https://x.com/venmo"
        rel="noopener noreferrer"
        target="_blank"
        aria-label="Visit Venmo on X"
        className="block w-full h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
      >
        <div className="w-[15.05px] h-[15.35px] bg-[url(https://c.animaapp.com/7bitgHh2/img/logo-blue-1@2x.png)] bg-cover bg-[50%_50%]" />
      </a>
    ),
    className: "relative w-[15.05px] h-[15.35px]",
  },
  {
    type: "icon",
    content: (
      <a
        href="https://www.instagram.com/venmo/"
        rel="noopener noreferrer"
        target="_blank"
        aria-label="Visit Venmo on Instagram"
        className="block w-full h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
      >
        <img
          className="relative w-[15.35px] h-[15.35px]"
          alt="Instagram"
          src="https://c.animaapp.com/7bitgHh2/img/-instagram.svg"
        />
      </a>
    ),
    className: "relative w-[15.35px] h-[15.35px]",
  },
];

export const Frame = (): JSX.Element => {
  return (
    <main
      className="flex flex-col w-[640px] items-center justify-center relative bg-white"
      data-model-id="939:2979"
      data-venmo-brand-colors-mode="light-mode"
    >
      <section
        className="inline-flex flex-col items-start relative flex-[0_0_auto]"
        aria-label="Hero"
      >
        <div className="flex w-[640px] bg-[#ffaa0f] flex-col items-start relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="flex flex-col w-[640px] items-start relative flex-[0_0_auto]">
              <header className="flex flex-col w-[640px] items-center justify-center pt-[22px] pb-1.5 px-0 relative flex-[0_0_auto] bg-white">
                <div className="inline-flex items-center justify-center gap-4 relative flex-[0_0_auto]">
                  <div className="inline-flex flex-col items-center justify-center gap-2.5 px-0 py-2.5 relative flex-[0_0_auto]">
                    <img
                      className="relative w-[118px] h-[23px] aspect-[5.13]"
                      alt="Venmo logo"
                      src="https://c.animaapp.com/7bitgHh2/img/venmo-logo.svg"
                    />
                  </div>
                  <div
                    className="relative w-0.5 h-[23px] bg-venmo-brand-colors-black-duplicate"
                    aria-hidden="true"
                  />
                  <img
                    className="relative w-[80.92px]"
                    alt="PayPal logo"
                    src="https://c.animaapp.com/7bitgHh2/img/pp.svg"
                  />
                </div>
              </header>
              <div className="flex flex-col w-[640px] items-center px-12 py-4 relative flex-[0_0_auto] bg-digital-ctas-linksvenmo-digital-blue">
                <div
                  className="relative self-stretch w-full h-8"
                  aria-hidden="true"
                />
                <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                  <div className="pt-3 pb-1.5 px-0 flex min-w-[260px] max-w-[592px] items-center justify-center gap-2.5 relative w-full flex-[0_0_auto]">
                    <h1 className="text-[length:var(--h2-48pt-font-size)] tracking-[var(--h2-48pt-letter-spacing)] leading-[var(--h2-48pt-line-height)] relative flex items-end justify-center flex-1 mt-[-1.00px] font-h2-48pt font-[number:var(--h2-48pt-font-weight)] text-white text-center [font-style:var(--h2-48pt-font-style)]">
                      Venmo more friends. 200M more friends.
                    </h1>
                  </div>
                  <div className="flex min-w-[260px] max-w-[592px] items-center gap-2.5 px-0 py-[11px] relative w-full flex-[0_0_auto]">
                    <p className="relative flex items-center justify-center flex-1 mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-[22.4px]">
                      Now you can send and receive money with 200M+ PayPal users
                      around the globe. Just search their phone number in the
                      Venmo app to get started.
                    </p>
                  </div>
                  <div className="flex w-[260px] items-center justify-center px-0 py-4 relative flex-[0_0_auto]">
                    <button
                      type="button"
                      className="all-[unset] box-border flex h-[38px] items-center justify-center px-5 py-4 relative flex-1 grow bg-white rounded-[26px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      aria-label="Try it now"
                    >
                      <span className="relative flex items-center justify-center w-fit mt-[-7.50px] mb-[-5.50px] [font-family:'Arial-Bold',Helvetica] font-bold text-black text-base text-center tracking-[0] leading-[19.2px] whitespace-nowrap">
                        Try it now
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div
                className="relative w-[640px] h-8 bg-digital-ctas-linksvenmo-digital-blue"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-wrap w-[640px] items-center gap-[0px_0px] pt-0 pb-12 px-12 relative flex-[0_0_auto] bg-digital-ctas-linksvenmo-digital-blue">
              <img
                className="relative flex-1 grow h-[408px]"
                alt="Friends around a table using Venmo and PayPal"
                src="https://c.animaapp.com/7bitgHh2/img/image-container.png"
              />
              <div className="w-[544px] relative h-8" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
      {featureSections.map((section, index) => {
        const imageBlock = (
          <div className="flex flex-col w-[260px] items-start justify-center gap-2.5 px-0 py-4 relative self-stretch">
            <img
              className={`relative self-stretch w-full ${section.imageHeightClass} ${index === 1 ? "object-cover" : index === 0 ? "object-cover" : ""}`}
              alt={section.imageAlt}
              src={section.imageSrc}
            />
          </div>
        );

        const textBlock = (
          <div className="flex flex-col w-[260px] items-start relative">
            <div className="flex min-w-[260px] max-w-[592px] items-center gap-2.5 pt-3.5 pb-2 px-0 relative w-full flex-[0_0_auto]">
              {index === 0 ? (
                <h2 className="relative flex items-end flex-1 mt-[-1.00px] [font-family:'Athletics-Bold',Helvetica] font-bold text-black text-4xl tracking-[-0.72px] leading-9">
                  {section.title}
                </h2>
              ) : (
                <h2 className="relative flex items-end flex-1 mt-[-1.00px] [font-family:'Athletics-Bold',Helvetica] font-bold text-black text-4xl tracking-[-0.72px] leading-9">
                  {section.title}
                </h2>
              )}
            </div>
            <div
              className={`flex flex-col min-w-[260px] max-w-[592px] items-start justify-center gap-2.5 ${section.bodyPaddingClass} relative w-full flex-[0_0_auto]`}
            >
              <p
                className={`relative flex items-center mt-[-1.00px] ${section.paragraphFontClass} ${section.textColorClass}`}
                dangerouslySetInnerHTML={{ __html: section.body }}
              />
            </div>
          </div>
        );

        return (
          <section
            key={section.title}
            className={section.sectionClass}
            aria-labelledby={`feature-title-${index}`}
          >
            {section.topSpacer}
            <div className="inline-flex items-center justify-center gap-6 relative flex-[0_0_auto]">
              {section.reverse ? (
                <>
                  {imageBlock}
                  <div className="sr-only" id={`feature-title-${index}`}>
                    {section.title}
                  </div>
                  {textBlock}
                </>
              ) : (
                <>
                  <div className="sr-only" id={`feature-title-${index}`}>
                    {section.title}
                  </div>
                  {textBlock}
                  {imageBlock}
                </>
              )}
            </div>
            {section.bottomSpacer}
          </section>
        );
      })}

      <div
        className="relative w-[640px] h-8 bg-basicswhite"
        aria-hidden="true"
      />
      <section
        className="flex flex-col w-[640px] items-start pt-12 pb-16 px-12 relative flex-[0_0_auto]"
        aria-label="Currency conversion call to action"
      >
        <div className="flex flex-col min-w-72 max-w-[592px] items-start justify-end gap-2.5 relative w-full flex-[0_0_auto]">
          <img
            className="relative min-w-72 max-w-[592.6px] w-full min-h-36 max-h-[296.3px] aspect-[2]"
            alt="Venmo and PayPal currency conversion example"
            src="https://c.animaapp.com/7bitgHh2/img/image.svg"
          />
        </div>
        <div className="flex flex-col min-w-72 max-w-[592px] items-center px-[47px] py-4 relative w-full flex-[0_0_auto] bg-digital-ctas-linksvenmo-digital-blue rounded-[0px_0px_16px_16px]">
          <div className="pt-3.5 pb-2 px-0 flex min-w-[260px] max-w-[592px] items-center justify-center gap-2.5 relative w-full flex-[0_0_auto]">
            <h2 className="text-[length:var(--h3-36pt-font-size)] tracking-[var(--h3-36pt-letter-spacing)] leading-[var(--h3-36pt-line-height)] relative flex items-end justify-center flex-1 mt-[-1.00px] font-h3-36pt font-[number:var(--h3-36pt-font-weight)] text-venmo-brand-colors-white text-center [font-style:var(--h3-36pt-font-style)]">
              We&apos;ll do the math.
            </h2>
          </div>
          <div className="flex min-w-[260px] max-w-[592px] items-center gap-2.5 px-0 py-[11px] relative w-full flex-[0_0_auto]">
            <p className="relative flex items-center justify-center flex-1 mt-[-1.00px] font-body-r font-[number:var(--body-r-font-weight)] text-venmo-brand-colors-white text-[length:var(--body-r-font-size)] text-center tracking-[var(--body-r-letter-spacing)] leading-[var(--body-r-line-height)] [font-style:var(--body-r-font-style)]">
              Choose from 25 currencies and let us handle the conversions.
            </p>
          </div>
          <div className="flex w-[260px] items-center justify-center px-0 py-4 relative flex-[0_0_auto]">
            <button
              type="button"
              className="all-[unset] box-border flex w-[260px] h-[38px] items-center justify-center px-5 py-4 relative bg-white rounded-[26px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Try it now"
            >
              <span className="relative flex items-center justify-center w-fit mt-[-7.50px] mb-[-5.50px] [font-family:'Arial-Bold',Helvetica] font-bold text-black text-base text-center tracking-[0] leading-[19.2px] whitespace-nowrap">
                Try it now
              </span>
            </button>
          </div>
        </div>
      </section>
      <footer className="flex flex-col w-[640px] items-start relative flex-[0_0_auto] bg-white">
        <img
          className="relative w-[640px] h-px mt-[-1.00px] object-cover"
          alt=""
          aria-hidden="true"
          src="https://c.animaapp.com/7bitgHh2/img/line-1.svg"
        />
        <div className="flex flex-col items-start gap-2.5 px-12 py-8 relative self-stretch w-full flex-[0_0_auto] bg-white">
          <div className="flex h-[17px] items-start justify-between relative self-stretch w-full">
            <div className="flex flex-col w-[85px] h-4 items-center gap-[1.67px] px-[6.2px] py-0 relative">
              <img
                className="relative w-[84.15px] h-[16.04px] mb-[-0.04px] ml-[-5.77px] mr-[-5.77px]"
                alt="Venmo"
                src="https://c.animaapp.com/7bitgHh2/img/logo@2x.png"
              />
            </div>
            <nav
              className="inline-flex items-start justify-end gap-3.5 relative flex-[0_0_auto]"
              aria-label="Footer links"
            >
              {socialLinks.map((item, index) => (
                <div key={index} className={item.className}>
                  {item.content}
                </div>
              ))}
            </nav>
          </div>
          <p className="relative self-stretch [font-family:'Arial-Regular',Helvetica] font-normal text-transparent text-[11px] tracking-[-0.11px] leading-[14px]">
            <span className="text-black tracking-[-0.01px]">*</span>
            <span className="[font-family:'Arial-Bold',Helvetica] font-bold text-black tracking-[-0.01px]">
              {" "}
              FPO OFFER TERMS <br />
            </span>
            <span className="text-black tracking-[-0.01px]">
              <br />
              Don&#39;t reply to this message. We&#39;ve sent it from a
              notification-only address that can&#39;t accept replies. If you
              need any help with Venmo, contact us directly.
              <br />
              <br />
              Venmo is a service of PayPal, Inc. (&#34;PayPal&#34;), a licensed
              provider of money transfer services. All money transmission is
              provided by PayPal pursuant to PayPal&#39;s licenses. PayPal&#39;s
              NMLS ID is # 910457.
              <br />
              <br />
              GEORGIA: PayPal, Inc., is licensed by the Georgia Department of
              Banking and Finance, License # 34967.
              <br />
              <br />
              MASSACHUSETTS: PayPal, Inc., holds Massachusetts Foreign
              Transmittal Agency License # FT3345.
              <br />
              <br />
              NEW YORK: PayPal, Inc., is licensed as a Money Transmitter by the
              New York State Department of Financial Services.
              <br />
              <br />
              PENNSYLVANIA: PayPal, Inc., is licensed to Transmit Money By
              Check, Draft or Money Order By The Department of Banking,
              Commonwealth of Pennsylvania.
              <br />
              <br />
              RHODE ISLAND: PayPal, Inc., is a Rhode Island Licensed Seller of
              Checks and Money Transferor.
              <br />
              <br />
              CONNECTICUT: PayPal, Inc. is Licensed by the State of Connecticut
              Department of Banking to perform Money Transmission, NMLS #910457,
              License Number MT-910457.
              <br />
              <br />
              Venmo is committed to your Privacy and the responsible handling of
              all personal data. To learn more, read the{" "}
            </span>
            <a
              href="https://venmo.com/legal/us-privacy-policy/"
              rel="noopener noreferrer"
              target="_blank"
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
            >
              <span className="text-[#0074de] tracking-[-0.01px] underline">
                Venmo Privacy Statement
              </span>
            </a>
            <span className="text-black tracking-[-0.01px]">
              .<br />
              <br />
              Venmo is located at 117 Barrow St., New York, NY 10014
              <br />
              <br />
              Security is important to us. If you&apos;ve received a suspicious
              text, email, or phone call that appears to be from Venmo, please{" "}
            </span>
            <a
              href="https://help.venmo.com/hc/en-us/requests/new?ticket_form_id=624807&tf_21125278682899=formNavFooter"
              rel="noopener noreferrer"
              target="_blank"
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
            >
              <span className="text-black tracking-[-0.01px]">contact us</span>
            </a>
            <span className="text-black tracking-[-0.01px]">
              {" "}
              directly. <br />
              <br />
            </span>
            <a
              href="#unsubscribe"
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074de]"
            >
              <span className="text-[#0074de] tracking-[-0.01px] underline">
                Unsubscribe
              </span>
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
};
