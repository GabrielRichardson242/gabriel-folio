import Image from "next/image";

export default function DigGalleries() {
  return (
    <main className="w-full overflow-x-hidden bg-[#242424]">
      <section className="relative h-[clamp(520px,44vw,650px)] w-full overflow-hidden">
        {/* Background image */}
        <Image
          src="/projects/galleries-thumbnail.jpg"
          alt="Digital gallery spatial prototype"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: "center 60%",
            filter: "brightness(0.46) saturate(0.9)",
          }}
        />

        {/* Darkening overlay */}
        <div className="absolute inset-0 bg-black/15" />

        {/* Content */}
        <div
          className="
            relative z-10
            mx-auto
            h-full
            w-full
            max-w-[1600px]
            px-[clamp(28px,4.5vw,72px)]
            pt-[clamp(42px,4.5vw,68px)]
            pb-[clamp(28px,3vw,48px)]
          "
        >
          <div className="w-full max-w-[900px]">
            {/* Title */}
            <h1
              className="
                whitespace-nowrap
                text-[clamp(64px,8vw,132px)]
                uppercase
                leading-[0.4]
                text-white
              "
              style={{
                fontFamily: "var(--font-grith)",
                fontWeight: 400,
                WebkitTextStroke: "0 transparent",
                textShadow: "none",
                paintOrder: "normal",
              }}
            >
              DIGITAL GALLERY SPACES
            </h1>

            {/* Metadata */}
            <div
              className="
                -mt-[20px]
                font-disket
                text-[clamp(9px,0.72vw,12px)]
                uppercase
                leading-[0.4]
                text-white
              "
            >
              {/* Team / Duration */}
              <div className="grid grid-cols-[110px_1fr] gap-x-[18px]">
                <p className="text-right">TEAM:</p>
                <p>4 MULTIDISCIPLINARY DESIGNERS</p>

                <p className="mt-[10px] text-right">DURATION:</p>
                <p className="mt-[10px]">12 WEEKS</p>
              </div>

              {/* Role */}
              <div className="mt-[20px] grid grid-cols-[110px_1fr] gap-x-[18px]">
                <p className="text-right">ROLE:</p>

                <div>
                  <p>PRODUCT STRATEGY</p>
                  <p className="mt-[8px]">PROTOTYPE DESIGN</p>
                  <p className="mt-[8px]">TECHNICAL DEVELOPMENT</p>
                </div>
              </div>

              {/* Contribution */}
              <div className="mt-[20px] grid grid-cols-[110px_1fr] gap-x-[18px]">
                <p className="text-right">CONTRIBUTION:</p>

                <div>
                  <p>OPPORTUNITY DISCOVERY</p>
                  <p className="mt-[8px]">PRODUCT PROPOSITION</p>
                  <p className="mt-[8px]">PROTOTYPE DIRECTION</p>
                  <p className="mt-[8px]">TECHNICAL DELIVERY</p>
                </div>
              </div>

              {/* Tools */}
              <div className="mt-[20px] grid grid-cols-[110px_1fr] gap-x-[18px]">
                <p className="text-right">TOOLS:</p>

                <div className="grid max-w-[360px] grid-cols-2 gap-x-[56px]">
                  <div>
                    <p>REACT</p>
                    <p className="mt-[8px]">THREE.JS</p>
                    <p className="mt-[8px]">SUPABASE</p>
                  </div>

                  <div>
                    <p>LIDAR</p>
                    <p className="mt-[8px]">DRACO COMPRESSION</p>
                    <p className="mt-[8px]">GIT</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        {/* ============================================================
            VOLLA INTRODUCTION
        ============================================================ */}

        <section className="w-full bg-[#242424]">
        <div
            className="
            mx-auto
            w-full
            max-w-[1600px]
            px-[clamp(60px,6.2vw,100px)]
            pb-[clamp(110px,10vw,165px)]
            pt-[clamp(70px,7vw,110px)]
            "
        >
            <div className="max-w-[690px]">
            <h2
                className="
                font-charter
                text-[clamp(72px,7vw,116px)]
                leading-[0.2]
                tracking-[-0.095em]
                text-white
                "
            >
                Volla
            </h2>

            <div
                className="
                mt-[30px]
                max-w-[670px]
                space-y-[26px]
                font-body
                text-[clamp(14px,1.05vw,17px)]
                leading-[1.35]
                text-white/85
                "
            >
                <p>
                This prototype investigates whether richer self expression through
                spatial portfolios can benefit emerging creatives when building
                useful and accessible networks.
                </p>

                <p>
                The project began as a mobile-first digital gallery space for
                emerging artists after noticing difficulties when
                presenting multidisciplinary work in unique ways online.
                </p>

                <p>
                Conversations with artists, designers and creative professionals
                gradually changed the direction of the project, shifting
                towards helping young freelancers reduce noise within their current
                networks.
                </p>

                <p>
                Each prototype was built to answer a specific set of product
                questions. The direction of the project changed as those questions
                were answered.
                </p>
            </div>
            </div>
        </div>
        </section>
        {/* ============================================================
            VOLLA JOURNEY / SYSTEM
        ============================================================ */}

        <section className="w-full bg-[#242424]">
        <div
            className="
            mx-auto
            grid
            w-full
            max-w-[1600px]
            grid-cols-[0.9fr_1.1fr]
            items-center
            gap-x-[clamp(60px,8vw,140px)]
            px-[clamp(60px,6.2vw,100px)]
            pb-[clamp(40px,4vw,70px)]
            pt-[clamp(100px,8vw,150px)]
            "
        >
            {/* LEFT: USER JOURNEY */}
            <div className="relative -translate-y-[100px]">
            <div className="relative flex flex-col items-center">
                {/* STEP 1 */}
                <div
                className="
                    relative
                    z-10
                    w-full
                    max-w-[440px]
                    rounded-[28px]
                    border
                    border-white/70
                    bg-[#242424]
                    px-[30px]
                    py-[2px]
                    text-white
                "
                >
                <div className="flex items-start gap-x-[22px]">
                    <div>
                    <h3 className="font-disket text-[clamp(12px,1.35vw,20px)] uppercase">
                        SOCIAL IDENTITY
                    </h3>

                    <p className="mt-[clamp(-6px,-0.3vw,-4px)] font-ibm-mono text-[clamp(9px,0.95vw,14px)] leading-[1.15] text-white/70">
                        Creatives connect through Instagram
                    </p>
                    </div>
                </div>
                </div>

                {/* CONNECTOR */}
                <div className="h-[34px] w-px bg-white/60" />

                {/* STEP 2 */}
                <div
                className="
                    relative
                    z-10
                    w-full
                    max-w-[440px]
                    rounded-[28px]
                    border
                    border-white/70
                    bg-[#242424]
                    px-[30px]
                    py-[2px]
                    text-white
                "
                >
                <div className="flex items-start gap-x-[22px]">
                    <div>
                    <h3 className="font-disket text-[clamp(12px,1.35vw,20px)] uppercase leading-none">
                        VOLLA PORTFOLIO
                    </h3>

                    <p className="mt-[clamp(-6px,-0.3vw,-4px)] max-w-[280px] font-ibm-mono text-[clamp(9px,0.95vw,14px)] leading-[1.15] text-white/70">
                        Express professional and creative identity
                    </p>
                    </div>
                </div>
                </div>

                {/* CONNECTOR */}
                <div className="relative h-[72px] w-px bg-white/60">
                <span
                    className="
                    absolute
                    left-[-8px]
                    top-[42px]
                    w-[120px]
                    -translate-x-full
                    whitespace-nowrap
                    font-body
                    text-[12px]
                    font-bold
                    uppercase
                    text-white/85
                    "
                >
                    Next Prototype
                </span>
                </div>

                {/* STEP 3 */}
                <div
                className="
                    relative
                    z-10
                    w-full
                    max-w-[440px]
                    rounded-[28px]
                    border
                    border-white/70
                    bg-[#242424]
                    px-[30px]
                    py-[2px]
                    text-white
                "
                >
                <div className="flex items-start gap-x-[22px]">
                    <div>
                    <h3 className="font-disket text-[clamp(12px,1.35vw,20px)] uppercase">
                        VOLLA NETWORK
                    </h3>

                    <p className="mt-[clamp(-6px,-0.3vw,-4px)] max-w-[280px] font-ibm-mono text-[clamp(9px,0.95vw,14px)] leading-[1.15] text-white/70">
                        Connect and organise professional contacts
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </div>

            {/* RIGHT: INSTAGRAM */}
            <div className="flex w-full justify-end pr-[clamp(12px,3vw,70px)]">
            <div className="relative w-full max-w-[360px]">
                <Image
                src="/projects/instagramimg.png"
                alt="Instagram profile used in the Volla workflow"
                width={900}
                height={1400}
                className="h-auto w-full object-contain"
                />
            </div>
            </div>
        </div>
        </section>

        {/* ============================================================
            CLICKABLE PROTOTYPE
        ============================================================ */}

        <section className="w-full bg-[#242424]">
        <div
            className="
            grid
            w-full
            grid-cols-[minmax(0,1fr)_clamp(430px,43vw,760px)]
            items-start
            pb-[clamp(100px,9vw,160px)]
            pt-0
            "
        >
            {/* LEFT: TEST QUESTIONS */}
            <div
            className="
                min-w-0
                pl-[clamp(78px,7vw,120px)]
            "
            >
            {/* VOLLA PORTFOLIOS */}
            <div className="relative z-10">
                <div
                className="
                    -mr-px
                    border
                    border-white/60
                    px-[clamp(18px,1.8vw,28px)]
                    pb-[2px]
                    pt-[5px]
                "
                >
                <h2
                    className="
                    font-head
                    text-[clamp(16px,1.45vw,23px)]
                    font-bold
                    uppercase
                    leading-[0.18]
                    text-white
                    "
                >
                    VOLLA PORTFOLIOS
                </h2>
                </div>

                <p
                className="
                    mt-[5px]
                    pl-[clamp(18px,1.8vw,28px)]
                    font-body
                    text-[clamp(11px,0.9vw,15px)]
                    font-light
                    uppercase
                    leading-[1.15]
                    text-white/70
                "
                >
                CLICKABLE PROTOTYPE TO TEST:
                </p>
            </div>

            {/* IDENTITY */}
            <div
                className="
                mt-[clamp(70px,6.5vw,105px)]
                ml-[clamp(55px,5vw,85px)]
                "
            >
                <div
                className="
                    -mr-px
                    border
                    border-white/60
                    px-[clamp(18px,1.8vw,28px)]
                    pb-[2px]
                    pt-[5px]
                "
                >
                <h2
                    className="
                    font-head
                    text-[clamp(16px,1.45vw,23px)]
                    font-bold
                    uppercase
                    leading-[0.18]
                    text-white
                    "
                >
                    IDENTITY
                </h2>
                </div>

                <div
                className="
                    mt-[clamp(10px,1vw,16px)]
                    pl-[clamp(20px,2vw,30px)]
                    space-y-[clamp(10px,1vw,16px)]
                    font-body
                    text-[clamp(11px,0.9vw,15px)]
                    leading-[1.35]
                    text-white/70
                "
                >
                <p>• Can identity be visualised with custom 3D spaces?</p>

                <p>
                    • Do the information modules allow for creative identity to emerge?
                </p>
                </div>
            </div>

            {/* INTERACTION */}
            <div
                className="
                mt-[clamp(58px,5.5vw,90px)]
                ml-[clamp(55px,5vw,85px)]
                "
            >
                <div
                className="
                    -mr-px
                    border
                    border-white/60
                    px-[clamp(18px,1.8vw,28px)]
                    pb-[2px]
                    pt-[5px]
                "
                >
                <h2
                    className="
                    font-head
                    text-[clamp(16px,1.45vw,23px)]
                    font-bold
                    uppercase
                    leading-[0.18]
                    text-white
                    "
                >
                    INTERACTION
                </h2>
                </div>

                <div
                className="
                    mt-[clamp(10px,1vw,16px)]
                    pl-[clamp(20px,2vw,30px)]
                    space-y-[clamp(10px,1vw,16px)]
                    font-body
                    text-[clamp(11px,0.9vw,15px)]
                    leading-[1.35]
                    text-white/70
                "
                >
                <p>• If the pipeline from Instagram to Volla works</p>

                <p>
                    • Is the reverse pipeline intuitive — or does messaging need to be
                    inbuilt?
                </p>
                </div>
            </div>
            </div>

            {/* RIGHT: CLICKABLE PROTOTYPE */}
            <div className="relative z-20 flex w-full justify-end">
            <div
                className="
                relative
                h-[98vh]
                min-h-[720px]
                max-h-[1080px]
                w-full
                overflow-hidden
                border
                border-white/60
                bg-[#181818]
                "
            >
                <Image
                src="/projects/DigGalPlaceholder.png"
                alt="Volla clickable spatial portfolio prototype"
                fill
                sizes="43vw"
                className="object-contain object-right"
                />
            </div>
            </div>
        </div>
        </section>

        {/* ============================================================
            PROGRESSION
        ============================================================ */}

        <section className="w-full bg-[#242424] text-white">
        <div
            className="
            mx-auto
            w-full
            max-w-[1600px]
            px-[clamp(70px,6.5vw,110px)]
            pb-[clamp(130px,11vw,190px)]
            pt-[clamp(100px,8vw,145px)]
            "
        >
            {/* ========================================================
                INTRO / KEY INSIGHT
            ======================================================== */}

            <div
            className="
                grid
                grid-cols-[1.35fr_0.85fr]
                items-end
                gap-x-[clamp(70px,8vw,140px)]
            "
            >
            {/* LEFT COPY */}
            <div className="max-w-[720px]">
                <h2
                className="
                    font-head
                    text-[clamp(18px,1.45vw,24px)]
                    font-bold
                    uppercase
                    leading-none
                "
                >
                PROGRESSION.
                </h2>

                <div
                className="
                    mt-[clamp(20px,2vw,30px)]
                    max-w-[690px]
                    space-y-[clamp(20px,2vw,30px)]
                    font-body
                    text-[clamp(13px,1vw,16px)]
                    leading-[1.35]
                    text-white/75
                "
                >
                <p>
                    During conversations with an emerging Art Director, I learned that
                    Instagram already functions as the primary professional networking
                    platform for many creatives. However, as responsibilities increased,
                    it became too noisy to use to build teams.
                </p>

                <p>
                    Utilising the same core concept of connecting creatives through
                    Instagram, the project evolved into a layer that enhances networking
                    behaviours.
                </p>
                </div>
            </div>

            {/* RIGHT: KEY INSIGHT */}
            <div
                className="
                self-end
                border-black/35
                bg-[#232323]
                px-[clamp(20px,2vw,30px)]
                py-[clamp(18px,1.6vw,26px)]
                shadow-[inset_0_0_14px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(255,255,255,0.035)]
                "
            >
                <p
                className="
                    font-body
                    text-[clamp(13px,1vw,16px)]
                    leading-[1.35]
                    text-white/75
                "
                >
                <strong className="font-bold text-white">
                    Key Insight:
                </strong>
                <br />
                Instagram was not the problem. Organisation after connection was.
                </p>
            </div>
            </div>

            {/* ========================================================
                BEHAVIOUR COMPARISON
            ======================================================== */}

            <div
            className="
                mt-[clamp(110px,10vw,165px)]
                grid
                grid-cols-2
                gap-x-[clamp(65px,7vw,120px)]
            "
            >
            {/* ======================================================
                CURRENT BEHAVIOUR
            ====================================================== */}

            <div>
                <h3
                className="
                    mb-[clamp(28px,2.7vw,42px)]
                    font-disket
                    text-[clamp(13px,1.1vw,17px)]
                    uppercase
                    leading-none
                    text-white
                "
                >
                CURRENT BEHAVIOUR OF YOUNG PROFESSIONALS
                </h3>

                {/* STEP 1 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Discover or work with a creative
                </p>
                </div>

                <div className="mx-auto h-[30px] w-px bg-white/55" />

                {/* STEP 2 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Connect through Instagram
                </p>
                </div>

                <div className="mx-auto h-[30px] w-px bg-white/55" />

                {/* STEP 3 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Follow
                </p>
                </div>

                <div className="mx-auto h-[52px] w-px bg-white/55" />

                {/* FINAL STATE */}
                <div
                className="
                    min-h-[130px]
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(24px,2vw,34px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.35]
                    text-white/85
                    "
                >
                    Contact becomes difficult to retrieve months later.
                </p>
                </div>
            </div>

            {/* ======================================================
                PROPOSED BEHAVIOUR
            ====================================================== */}

            <div>
                <h3
                className="
                    mb-[clamp(28px,2.7vw,42px)]
                    font-disket
                    text-[clamp(13px,1.1vw,17px)]
                    uppercase
                    leading-none
                    text-white
                "
                >
                PROPOSED BEHAVIOUR
                </h3>

                {/* STEP 1 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Discover or work with a creative
                </p>
                </div>

                <div className="mx-auto h-[30px] w-px bg-white/55" />

                {/* STEP 2 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Connect through Instagram
                </p>
                </div>

                <div className="mx-auto h-[30px] w-px bg-white/55" />

                {/* STEP 3 */}
                <div
                className="
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(14px,1.25vw,19px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.15]
                    text-white/85
                    "
                >
                    Follow + Add them to your Volla network
                </p>
                </div>

                <div className="mx-auto h-[52px] w-px bg-white/55" />

                {/* FINAL STATE */}
                <div
                className="
                    min-h-[130px]
                    rounded-[22px]
                    border
                    border-white/65
                    px-[clamp(24px,2.3vw,38px)]
                    py-[clamp(18px,1.6vw,26px)]
                "
                >
                <p
                    className="
                    font-ibm-mono
                    text-[clamp(11px,0.9vw,14px)]
                    leading-[1.25]
                    text-white/85
                    "
                >
                    Organise for easy outreach:
                </p>

                <div
                    className="
                    mt-[12px]
                    grid
                    grid-cols-2
                    gap-x-[clamp(30px,4vw,70px)]
                    font-ibm-mono
                    text-[clamp(10px,0.85vw,13px)]
                    leading-[1.45]
                    text-white/85
                    "
                >
                    <div>
                    <p>• Notes</p>
                    <p>• Discipline</p>
                    <p>• Where we met</p>
                    </div>

                    <div>
                    <p>• Links</p>
                    <p>• Portfolio</p>
                    <p>• Availability</p>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>

        {/* ============================================================
            PROTOTYPE LOG
        ============================================================ */}

        <section className="w-full bg-[#242424] text-white">
        <div
            className="
            mx-auto
            w-full
            max-w-[1800px]
            px-[clamp(28px,3.2vw,54px)]
            pb-[clamp(90px,7vw,130px)]
            pt-[clamp(70px,6vw,105px)]
            "
        >
            {/* ========================================================
                INTRODUCTION
            ======================================================== */}

            <div className="
            max-w-[760px]
            ml-[clamp(32px,3vw,46px)]
            ">
            <h2
                className="
                font-head
                text-[clamp(18px,1.45vw,24px)]
                font-bold
                uppercase
                leading-none
                text-white
                "
            >
                PROTOTYPE LOG.
            </h2>

            <div
                className="
                mt-[clamp(18px,1.6vw,26px)]
                max-w-[720px]
                space-y-[clamp(14px,1.3vw,20px)]
                font-body
                text-[clamp(12px,0.9vw,15px)]
                leading-[1.25]
                text-white/75
                "
            >
                <p>
                Although this project started as a spatial gallery for emerging
                artists with built in e-commerce, the proposition was changed after
                testing and user conversations, forcing new prototypes to be built
                and tested off the back of new questions. The answer determined what
                was built next.
                </p>

                <p>This log begins at the first major prototype.</p>
            </div>
            </div>

            {/* ========================================================
                QUESTION 1
            ======================================================== */}

            <div className="mt-[clamp(65px,5.5vw,95px)]">
            {/* QUESTION HEADER */}
            <div
                className="
                grid
                max-w-[850px]
                grid-cols-[88px_1fr]
                gap-x-[clamp(18px,2vw,32px)]
                gap-y-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.05]
                text-white
                "
            >
                <p className="font-[1000]">Question 1.</p>

                <p className="font-bold">
                Can a digital gallery platform become a viable product for emerging
                artists?
                </p>

                <p className="font-[1000]">Duration:</p>
                <p className="font-bold">8 weeks</p>

                <p className="font-[1000]">Goal:</p>
                <p className="font-bold">
                Produce a product, business concept and pitch
                </p>
            </div>

            {/* ======================================================
                MAIN GRID
            ====================================================== */}

            <div
                className="
                mt-[clamp(28px,2.8vw,44px)]
                grid
                grid-cols-[minmax(260px,0.66fr)_minmax(0,1.5fr)]
                items-start
                gap-x-[clamp(22px,2.5vw,40px)]
                "
            >
                {/* ====================================================
                    LEFT COLUMN
                ==================================================== */}

                <div className="space-y-[8px]">
                {/* INITIAL PRODUCT CONCEPT */}
                <div className="border border-white/55">
                    <div
                    className="
                        bg-[#d8d8d8]
                        px-[12px]
                        pb-[5px]
                        pt-[6px]
                        font-head
                        text-[clamp(9px,0.68vw,11px)]
                        font-bold
                        uppercase
                        leading-[0.9]
                        text-[#242424]
                    "
                    >
                    INITIAL PRODUCT CONCEPT
                    </div>

                    <div
                    className="
                        px-[12px]
                        py-[10px]
                        font-body
                        text-[clamp(10px,0.72vw,12px)]
                        leading-[1.16]
                        text-white/74
                    "
                    >
                    <p>
                        Young artists who already use social sites to promote work can
                        use this to sell their work.
                    </p>

                    <p className="mt-[10px]">
                        Can also share, collaborate, communicate with others on the
                        site.
                    </p>

                    <p className="mt-[10px]">
                        Can LiDAR become a valuable personalisation tool?
                    </p>
                    </div>
                </div>

                {/* WHAT WORKED */}
                <div className="border border-white/55">
                    <div
                    className="
                        bg-[#d8d8d8]
                        px-[12px]
                        pb-[5px]
                        pt-[6px]
                        font-head
                        text-[clamp(9px,0.68vw,11px)]
                        font-bold
                        uppercase
                        leading-[0.9]
                        text-[#242424]
                    "
                    >
                    WHAT WORKED
                    </div>

                    <div
                    className="
                        px-[12px]
                        py-[9px]
                        font-body
                        text-[clamp(10px,0.72vw,12px)]
                        leading-[1.12]
                        text-white/74
                    "
                    >
                    <p className="font-bold text-white">
                        Technical achievements.
                    </p>

                    <ul className="mt-[5px] list-disc pl-[18px]">
                        <li>Automated LiDAR optimisation</li>
                        <li>Spatial editor</li>
                        <li>User publishing workflow</li>
                    </ul>

                    <p className="mt-[10px] font-bold text-white">
                        Product findings
                    </p>

                    <ul className="mt-[5px] list-disc pl-[18px]">
                        <li>Spatial galleries generated curiosity</li>
                        <li>Upload workflow felt achievable</li>
                        <li>Technical pipeline proved feasible</li>
                    </ul>
                    </div>
                </div>

                {/* WHAT FAILED */}
                <div className="border border-white/55">
                    <div
                    className="
                        bg-[#d8d8d8]
                        px-[12px]
                        pb-[5px]
                        pt-[6px]
                        font-head
                        text-[clamp(9px,0.68vw,11px)]
                        font-bold
                        uppercase
                        leading-[0.9]
                        text-[#242424]
                    "
                    >
                    WHAT FAILED
                    </div>

                    <div
                    className="
                        px-[12px]
                        py-[9px]
                        font-body
                        text-[clamp(10px,0.72vw,12px)]
                        leading-[1.14]
                        text-white/74
                    "
                    >
                    <ul className="list-disc space-y-[4px] pl-[18px]">
                        <li>Not able to define value propositions</li>

                        <li>
                        Users couldn&apos;t identify why they should use the
                        platform.
                        </li>

                        <li>Marketplace proved unnecessary and distracting.</li>

                        <li>
                        Industry professionals remarked &apos;Scale&apos; should not
                        have been the primary focus.
                        </li>
                    </ul>
                    </div>
                </div>
                </div>

                {/* ====================================================
                    RIGHT COLUMN
                ==================================================== */}

                <div>
                {/* IMAGE PLACEHOLDER */}
                <div
                    className="
                    flex
                    aspect-[1.9]
                    w-full
                    items-center
                    justify-center
                    bg-[#d8d8d8]
                    font-ibm-mono
                    text-[clamp(12px,0.9vw,15px)]
                    text-[#242424]
                    "
                >
                    image of prot 1
                </div>

                {/* BOTTOM CARDS */}
                <div
                    className="
                    mt-[10px]
                    grid
                    grid-cols-2
                    gap-x-[8px]
                    "
                >
                    {/* KEY LEARNING */}
                    <div className="border border-white/55">
                    <div
                        className="
                        bg-[#d8d8d8]
                        px-[12px]
                        pb-[5px]
                        pt-[6px]
                        font-head
                        text-[clamp(9px,0.68vw,11px)]
                        font-bold
                        uppercase
                        leading-[0.9]
                        text-[#242424]
                        "
                    >
                        KEY LEARNING
                    </div>

                    <div
                        className="
                        px-[12px]
                        py-[9px]
                        font-body
                        text-[clamp(10px,0.72vw,12px)]
                        leading-[1.14]
                        text-white/74
                        "
                    >
                        <p>
                        A technically impressive prototype cannot compensate for an
                        unclear value proposition.
                        </p>

                        <p className="mt-[10px]">
                        I had misunderstood what proof was required. I thought
                        without proof of scale or backend, we didn&apos;t have a
                        product, so it didn&apos;t matter what it looked like. The
                        people we pitched to were much more focused on engaging
                        potential customers than proving a product existed.
                        </p>
                    </div>
                    </div>

                    {/* NEXT STEPS */}
                    <div className="border border-white/55">
                    <div
                        className="
                        bg-[#d8d8d8]
                        px-[12px]
                        pb-[5px]
                        pt-[6px]
                        font-head
                        text-[clamp(9px,0.68vw,11px)]
                        font-bold
                        uppercase
                        leading-[0.9]
                        text-[#242424]
                        "
                    >
                        NEXT STEPS
                    </div>

                    <div
                        className="
                        px-[12px]
                        py-[9px]
                        font-body
                        text-[clamp(10px,0.72vw,12px)]
                        leading-[1.14]
                        text-white/74
                        "
                    >
                        <ul className="list-disc space-y-[8px] pl-[18px]">
                        <li>
                            Re-evaluate the values and scrap concepts of scale. Prove
                            why people would use it first.
                        </li>

                        <li>
                            Build specifically around the next value propositions that
                            need testing.
                        </li>

                        <li>
                            Find a better LiDAR scan that shows personality.
                        </li>
                        </ul>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>


        {/* ========================================================
            QUESTION 2
        ============================================================ */}

        <div className="mt-[clamp(110px,8vw,150px)]">
        {/* QUESTION HEADER */}
        <div
            className="
            grid
            max-w-[850px]
            grid-cols-[88px_1fr]
            gap-x-[clamp(18px,2vw,32px)]
            gap-y-[10px]
            font-body
            text-[clamp(10px,0.72vw,12px)]
            leading-[1.05]
            text-white
            "
        >
            <p className="font-[800]">Question 2.</p>

            <p className="font-bold">
            Can spatial portfolios communicate identity better than conventional
            portfolios?
            </p>

            <p className="font-[800]">Duration:</p>
            <p className="font-bold">2 weeks</p>

            <p className="font-[800]">Goal:</p>
            <p className="font-bold">
            Validate new value propositions through a focused prototype
            </p>
        </div>

        {/* MAIN QUESTION GRID */}
        <div
            className="
            mt-[clamp(28px,2.8vw,44px)]
            grid
            grid-cols-[minmax(260px,0.66fr)_minmax(0,1.5fr)]
            items-start
            gap-x-[clamp(22px,2.5vw,40px)]
            "
        >
            {/* ====================================================
                LEFT COLUMN
            ==================================================== */}

            <div className="space-y-[8px]">
            {/* HYPOTHESIS */}
            <div className="border border-white/55">
                <div
                className="
                    bg-[#d8d8d8]
                    px-[12px]
                    pb-[5px]
                    pt-[6px]
                    font-head
                    text-[clamp(9px,0.68vw,11px)]
                    font-bold
                    uppercase
                    leading-[0.9]
                    text-[#242424]
                "
                >
                HYPOTHESIS
                </div>

                <div
                className="
                    px-[12px]
                    py-[9px]
                    font-body
                    text-[clamp(10px,0.72vw,12px)]
                    leading-[1.14]
                    text-white/74
                "
                >
                <p>
                    Spatial portfolios can express personality better than traditional
                    static portfolios without sacrificing professionalism.
                </p>
                </div>
            </div>

            {/* WHAT WORKED */}
            <div className="border border-white/55">
                <div
                className="
                    bg-[#d8d8d8]
                    px-[12px]
                    pb-[5px]
                    pt-[6px]
                    font-head
                    text-[clamp(9px,0.68vw,11px)]
                    font-bold
                    uppercase
                    leading-[0.9]
                    text-[#242424]
                "
                >
                WHAT WORKED
                </div>

                <div
                className="
                    px-[12px]
                    py-[9px]
                    font-body
                    text-[clamp(10px,0.72vw,12px)]
                    leading-[1.14]
                    text-white/74
                "
                >
                <ul className="list-disc space-y-[4px] pl-[18px]">
                    <li>Shows how the site exists naturally</li>
                    <li>Natural exploration encouraged interaction</li>
                    <li>
                    Overall much better display of the product and value propositions.
                    </li>
                </ul>
                </div>
            </div>

            {/* WHAT FAILED */}
            <div className="border border-white/55">
                <div
                className="
                    bg-[#d8d8d8]
                    px-[12px]
                    pb-[5px]
                    pt-[6px]
                    font-head
                    text-[clamp(9px,0.68vw,11px)]
                    font-bold
                    uppercase
                    leading-[0.9]
                    text-[#242424]
                "
                >
                WHAT FAILED
                </div>

                <div
                className="
                    px-[12px]
                    py-[9px]
                    font-body
                    text-[clamp(10px,0.72vw,12px)]
                    leading-[1.14]
                    text-white/74
                "
                >
                <ul className="list-disc space-y-[4px] pl-[18px]">
                    <li>
                    Visual design had been deprioritised to encourage testing of
                    features. It was taken less seriously due to its apparent
                    simplicity.
                    </li>

                    <li>Lost showing off other features.</li>
                </ul>
                </div>
            </div>
            </div>

            {/* ====================================================
                RIGHT COLUMN
            ==================================================== */}

            <div>
            {/* IMAGE PAIR */}
            <div
                className="
                mx-auto
                grid
                max-w-[720px]
                grid-cols-2
                items-start
                gap-x-[12px]
                "
            >
                {/* INSTAGRAM */}
                <div className="relative mx-auto w-full max-w-[300px]">
                <Image
                    src="/projects/instagramimg.png"
                    alt="Instagram profile used in Volla prototype testing"
                    width={900}
                    height={1400}
                    className="h-auto w-full object-contain"
                />
                </div>

                {/* VOLLA PROTOTYPE */}
                <div className="relative mx-auto w-full max-w-[360px]">
                <Image
                    src="/projects/DigGalProt1.png"
                    alt="Volla spatial portfolio prototype"
                    width={1100}
                    height={1400}
                    className="h-auto w-full object-contain"
                />
                </div>
            </div>

            {/* BOTTOM CARDS */}
            <div
                className="
                mt-[10px]
                grid
                grid-cols-2
                gap-x-[8px]
                "
            >
                {/* KEY LEARNING */}
                <div className="border border-white/55">
                <div
                    className="
                    bg-[#d8d8d8]
                    px-[12px]
                    pb-[5px]
                    pt-[6px]
                    font-head
                    text-[clamp(9px,0.68vw,11px)]
                    font-bold
                    uppercase
                    leading-[0.9]
                    text-[#242424]
                    "
                >
                    KEY LEARNING
                </div>

                <div
                    className="
                    px-[12px]
                    py-[9px]
                    font-body
                    text-[clamp(10px,0.72vw,12px)]
                    leading-[1.14]
                    text-white/74
                    "
                >
                    <p>
                    Designing with value propositions as a framework makes decision
                    making much faster and easier.
                    </p>

                    <p className="mt-[10px]">
                    Must build for the type of proof needed — meaning testers and test
                    conditions need to be understood first.
                    </p>

                    <p className="mt-[10px]">
                    Removing unnecessary functionality made user feedback
                    significantly more specific.
                    </p>
                </div>
                </div>

                {/* NEXT STEPS */}
                <div className="border border-white/55">
                <div
                    className="
                    bg-[#d8d8d8]
                    px-[12px]
                    pb-[5px]
                    pt-[6px]
                    font-head
                    text-[clamp(9px,0.68vw,11px)]
                    font-bold
                    uppercase
                    leading-[0.9]
                    text-[#242424]
                    "
                >
                    NEXT STEPS
                </div>

                <div
                    className="
                    px-[12px]
                    py-[9px]
                    font-body
                    text-[clamp(10px,0.72vw,12px)]
                    leading-[1.14]
                    text-white/74
                    "
                >
                    <ul className="list-disc space-y-[8px] pl-[18px]">
                    <li>Build branding and fully design UI.</li>

                    <li>
                        Establish whether the product should remain free or develop
                        viable revenue streams.
                    </li>
                    </ul>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>

        {/* ========================================================
            QUESTION 3
        ============================================================ */}

        <div className="mt-[clamp(110px,8vw,150px)]">
        {/* QUESTION HEADER */}
        <div
            className="
            grid
            max-w-[900px]
            grid-cols-[88px_1fr]
            gap-x-[clamp(18px,2vw,32px)]
            font-body
            text-[clamp(10px,0.72vw,12px)]
            leading-[1.05]
            text-white
            "
        >
            <p className="font-[800]">Question 3.</p>

            <p className="font-[800]">
            Can this behaviour fit naturally into existing professional workflows?
            </p>
        </div>

        {/* KEY INSIGHT */}
        <div
            className="
            mt-[clamp(24px,2.5vw,38px)]
            max-w-[610px]
            bg-[#232323]
            px-[18px]
            py-[16px]
            shadow-[inset_0_0_14px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(255,255,255,0.025)]
            "
        >
            <p
            className="
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.2]
                text-white/76
            "
            >
            <strong className="font-[800] text-white">
                Key Insight:
            </strong>
            <br />
            Instagram was not the problem. Organisation after connection was.
            </p>
        </div>

        {/* NEW TARGET AUDIENCE */}
        <div className="mt-[clamp(34px,3vw,52px)] max-w-[405px] border border-white/55">
            <div
            className="
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
            "
            >
            NEW TARGET AUDIENCE
            </div>

            <div
            className="
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.14]
                text-white/74
            "
            >
            24–28 year old freelance creative professionals
            </div>
        </div>

        {/* ======================================================
            DIRECTIONS / CURRENT POSITION
        ====================================================== */}

        <div
            className="
            mt-[clamp(48px,4.5vw,72px)]
            grid
            grid-cols-[minmax(0,1.55fr)_minmax(280px,0.78fr)]
            items-start
            gap-x-[clamp(28px,3.5vw,58px)]
            "
        >
            {/* ====================================================
                LEFT: PRODUCT DIRECTIONS
            ==================================================== */}

            <div className="space-y-[12px]">
           {/* ==================================================
            SPATIAL PORTFOLIOS
        ================================================== */}

        <div className="grid grid-cols-2 gap-x-[10px]">
        {/* LEFT SIDE */}
        <div>
            <div
            className="
                relative
                z-10
                -mr-[10px]
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
            "
            >
            NEW HYPOTHESIS: SPATIAL PORTFOLIOS
            </div>

            <div
            className="
                border
                border-white/55
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.16]
                text-white/74
            "
            >
            Spatial portfolios could differentiate Volla from conventional
            professional networking tools by providing a richer expression of
            creative identity.
            </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
            <div
            className="
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
            "
            >
            TO TEST:
            </div>

            <div
            className="
                border
                border-white/55
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.16]
                text-white/74
            "
            >
            <ul className="list-disc space-y-[4px] pl-[18px]">
                <li>
                Do professional creatives value richer spatial identity at all?
                </li>

                <li>
                Does the current gallery format feel professionally appropriate?
                </li>

                <li>
                If not, what level of spatial expression is useful without becoming
                distracting?
                </li>
            </ul>

            <p className="mt-[10px]">
                Possible outcome: Spatial portfolios become optional extra.
            </p>
            </div>
        </div>
        </div>

        {/* ==================================================
            CREATIVE NETWORKING
        ================================================== */}

        <div className="grid grid-cols-2 gap-x-[10px]">
        {/* LEFT SIDE */}
        <div>
            <div
            className="
                relative
                z-10
                -mr-[10px]
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
            "
            >
            PRODUCT DIRECTION B: CREATIVE NETWORKING
            </div>

            <div className="border border-white/55">
            <div
                className="
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.16]
                text-white/74
                "
            >
                Private organisation tool for professional contacts, connected to
                existing behaviours on Instagram.
            </div>

            <div
                className="
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
                "
            >
                VALUE PROPOSITION
            </div>

            <div
                className="
                border-t
                border-white/55
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.16]
                text-white/74
                "
            >
                Make creative contacts easier to organise, remember and re-engage with
                without changing how professionals already connect.
            </div>
            </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
            <div
            className="
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
            "
            >
            TO TEST:
            </div>

            <div
            className="
                border
                border-white/55
                px-[12px]
                py-[10px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.16]
                text-white/74
            "
            >
            <p>Start research process:</p>

            <ul className="mt-[5px] list-disc space-y-[4px] pl-[30px]">
                <li>How are contacts currently organised?</li>

                <li>
                Where does the existing Instagram → contact → collaboration workflow
                break down?
                </li>

                <li>Which information would be useful?</li>
            </ul>

            <p className="mt-[10px]">
                Build a focused prototype to test the highest-risk assumptions.
            </p>
            </div>
        </div>
        </div>
        </div>

            {/* ====================================================
                RIGHT: CURRENT POSITION
            ==================================================== */}

            <div className="border border-white/55">
            <div
                className="
                bg-[#d8d8d8]
                px-[12px]
                pb-[5px]
                pt-[6px]
                font-head
                text-[clamp(9px,0.68vw,11px)]
                font-bold
                uppercase
                leading-[0.9]
                text-[#242424]
                "
            >
                CURRENT POSITION
            </div>

            <div
                className="
                px-[14px]
                py-[12px]
                font-body
                text-[clamp(10px,0.72vw,12px)]
                leading-[1.18]
                text-white/74
                "
            >
                <p>
                Existing evidence suggests professional creatives can struggle to
                manage contacts accumulated through Instagram.
                </p>

                <p className="mt-[12px]">
                Further research would establish how widespread this behaviour is,
                what tools professionals currently use, and where existing solutions
                fail or remain undiscovered.
                </p>

                <p className="mt-[12px]">
                Spatial identity remains under validation. It may become a
                differentiating layer within Volla, a simpler professional profile,
                or a separate product more tailored towards self expression.
                </p>

                <p className="mt-[18px]">
                <strong className="font-[800] text-white">Next:</strong>{" "}
                investigate existing workflows and tools → identify common pain
                points → define the highest-risk assumptions → build a focused
                networking prototype.
                </p>
            </div>
            </div>
        </div>
        </div>
    </div>
    </section>
    </main>
  );
}
