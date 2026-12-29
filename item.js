// Shared by all single item pages. Keep this file in the same folder as them.
(function () {
  var css = "\n    :root {\n      --bg: #0d0d0f;\n      --surface: #161619;\n      --surface2: #1d1d21;\n      --line: #2a2a30;\n      --text: #dadada;\n      --muted: #9b978e;\n      --accent: #92A4B1;\n      --price: #d9a441;\n      --pickup: #e88a8a;\n      --pack: #8fd08a;\n      --post: #b79cf0;\n      --head: 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif;\n      --body: 'Barlow', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;\n    }\n\n    * {\n      box-sizing: border-box\n    }\n\n    html {\n      scroll-padding-top: 64px;\n      scrollbar-gutter: stable\n    }\n\n    body {\n      margin: 0;\n      background: #0a0a0a linear-gradient(to right, #0a0a0a, #313131);\n      color: var(--text);\n      font: 16px/1.55 var(--body);\n      -webkit-font-smoothing: antialiased\n    }\n\n    a {\n      color: var(--accent)\n    }\n\n    .wrap {\n      max-width: 1200px;\n      margin: 0 auto;\n      padding: 0 20px\n    }\n\n    /* nav */\n    nav {\n      position: sticky;\n      top: 0;\n      z-index: 10;\n      background: rgba(13, 13, 15, .94);\n      -webkit-backdrop-filter: blur(8px);\n      backdrop-filter: blur(8px);\n      border-bottom: 1px solid var(--line)\n    }\n\n    nav .wrap {\n      display: flex;\n      gap: 4px;\n      overflow-x: auto;\n      scrollbar-width: none\n    }\n\n    nav a {\n      flex: none;\n      color: var(--muted);\n      text-decoration: none;\n      font: 600 18px var(--head);\n      letter-spacing: .1em;\n      text-transform: uppercase;\n      padding: 12px 12px;\n      border-bottom: 2px solid transparent\n    }\n\n    nav a:hover {\n      color: var(--text);\n      border-color: var(--accent)\n    }\n\n    /* sections */\n    section {\n      padding: 36px 0 0\n    }\n\n    #info {\n      padding-top: 50px;\n    }\n\n    #amps {\n      padding-top: 0px;\n    }\n\n    #cabs {\n      padding-top: 0px;\n    }\n\n    section h2 {\n      font: 700 clamp(24px, 4vw, 32px)/1 var(--head);\n      letter-spacing: .04em;\n      text-transform: uppercase;\n      margin: 0 0 14px;\n      display: flex;\n      align-items: center;\n      gap: 10px\n    }\n\n    /* info */\n    .lead {\n      color: var(--text);\n      margin: 0 0 14px;\n      max-width: 80ch;\n      font-size: 14.5px\n    }\n\n    .lead p {\n      margin: 0 0 4px\n    }\n\n    .cards {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n      gap: 12px\n    }\n\n    .card,\n    .key {\n      background: var(--surface);\n      border: 1px solid var(--line);\n      border-radius: 8px;\n      padding: 14px 18px;\n      font-size: 14.5px;\n      line-height: 1.5\n    }\n\n    .card h3,\n    .key h3 {\n      font: 600 17px var(--head);\n      letter-spacing: .08em;\n      text-transform: uppercase;\n      color: var(--accent);\n      margin: 0 0 8px\n    }\n\n    .card p {\n      margin: 0 0 8px\n    }\n\n    .card p:last-child,\n    .card ul:last-child {\n      margin-bottom: 0\n    }\n\n    .card ul {\n      margin: 0 0 8px;\n      padding-left: 18px\n    }\n\n    .card li {\n      margin-bottom: 5px\n    }\n\n    .card li::marker {\n      color: var(--accent)\n    }\n\n    .key {\n      margin-top: 12px\n    }\n\n    .key .sub {\n      color: var(--muted);\n      margin: 0 0 10px\n    }\n\n    .key dl {\n      display: grid;\n      grid-template-columns: auto 1fr;\n      gap: 8px 14px;\n      align-items: center;\n      margin: 0\n    }\n\n    .key dt,\n    .key dd {\n      margin: 0\n    }\n\n    /* pills + buttons */\n    .pill {\n      display: inline-block;\n      font: 600 12px var(--head);\n      letter-spacing: .1em;\n      padding: 2px 8px;\n      border-radius: 5px;\n      border: 1px solid;\n      white-space: nowrap\n    }\n\n    .pill.pickup {\n      color: var(--pickup);\n      background: rgba(232, 138, 138, .1);\n      border-color: rgba(232, 138, 138, .4)\n    }\n\n    .pill.pack {\n      color: var(--pack);\n      background: rgba(143, 208, 138, .1);\n      border-color: rgba(143, 208, 138, .4)\n    }\n\n    .pill.post {\n      color: var(--post);\n      background: rgba(183, 156, 240, .1);\n      border-color: rgba(183, 156, 240, .4)\n    }\n\n    .btn {\n      display: inline-block;\n      font: 600 11px var(--body);\n      text-decoration: none;\n      color: var(--text);\n      background: var(--surface2);\n      border: 1px solid var(--line);\n      border-radius: 5px;\n      padding: 2px 8px;\n      white-space: nowrap\n    }\n\n    .btn:hover {\n      border-color: var(--accent);\n      color: var(--accent)\n    }\n\n    .none {\n      color: var(--line)\n    }\n\n    /* tables: full listings on desktop, compact listing cards on phones */\n    .tablewrap {\n      border: 1px solid var(--line);\n      border-radius: 8px;\n      overflow-x: auto;\n      background: var(--surface)\n    }\n\n    table {\n      width: 100%;\n      min-width: 860px;\n      border-collapse: collapse\n    }\n\n    th {\n      font: 600 13px var(--head);\n      letter-spacing: .12em;\n      text-transform: uppercase;\n      color: var(--muted);\n      text-align: left;\n      background: var(--surface2);\n      padding: 8px 10px;\n      border-bottom: 1px solid var(--line);\n      white-space: nowrap\n    }\n\n    td {\n      padding: 7px 10px;\n      border-bottom: 1px solid var(--line);\n      vertical-align: middle;\n      font-size: 13.5px;\n      line-height: 1.4\n    }\n\n    tbody tr:last-child td {\n      border-bottom: 0\n    }\n\n    tbody tr:hover {\n      background: rgba(255, 255, 255, .025)\n    }\n\n    td.item {\n      font-weight: 600;\n      width: 288px;\n      min-width: 245px\n    }\n\n    td.price {\n      font: 600 15px var(--head);\n      letter-spacing: .02em;\n      color: var(--price);\n      white-space: nowrap;\n      font-variant-numeric: tabular-nums\n    }\n\n    td.notes {\n      color: #cfcbc2;\n      overflow-wrap: anywhere\n    }\n\n    td.notes a {\n      font-size: 13px\n    }\n\n    th:nth-child(3),\n    th:nth-child(4),\n    th:nth-child(5) {\n      width: 1%\n    }\n\n    .callout {\n      margin: 30px 0 0;\n      padding: 10px 14px;\n      border: 1px dashed var(--accent);\n      border-radius: 8px;\n      color: var(--accent);\n      font-size: 14px\n    }\n\n    @media (max-width:820px) {\n      .wrap {\n        padding: 0 12px\n      }\n\n      td.item {\n        position: sticky;\n        left: 0;\n        background: var(--surface);\n        z-index: 1;\n        box-shadow: 1px 0 0 var(--line)\n      }\n\n      th:first-child {\n        position: sticky;\n        left: 0;\n        z-index: 2\n      }\n    }\n\n    /* ---- robustness additions ---- */\n    html {\n      -webkit-text-size-adjust: 100%;\n      text-size-adjust: 100%;\n      color-scheme: dark\n    }\n\n    /* replaces the two  tags that used to sit under the intro text */\n    .lead {\n      margin-bottom: 40px\n    }\n\n    /* cards: never wider than the screen (fixes overflow on 320px phones) */\n    .cards {\n      grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr))\n    }\n\n    /* respect phone notches in landscape */\n    .wrap {\n      padding-left: max(20px, env(safe-area-inset-left));\n      padding-right: max(20px, env(safe-area-inset-right))\n    }\n\n    /* keyboard focus + reduced motion */\n    a:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 2px\n    }\n\n\n\n    /* table scrolling feel */\n    .tablewrap {\n      -webkit-overflow-scrolling: touch;\n      overscroll-behavior-x: contain\n    }\n\n    td.notes {\n      min-width: 280px\n    }\n\n    .btn {\n      margin: 1px 0\n    }\n\n    tbody tr:hover td.item {\n      background: #1b1b1f\n    }\n\n    /* touch screens: bigger tap targets */\n    @media (pointer: coarse) {\n      nav a {\n        padding: 14px 12px\n      }\n\n      .btn {\n        font-size: 12px;\n        padding: 6px 10px\n      }\n\n      td {\n        padding-top: 9px;\n        padding-bottom: 9px\n      }\n    }\n\n    @media (max-width:820px) {\n      .wrap {\n        padding-left: max(12px, env(safe-area-inset-left));\n        padding-right: max(12px, env(safe-area-inset-right))\n      }\n\n      .lead {\n        margin-bottom: 24px\n      }\n\n      /* narrower pinned Item column leaves more room for the rest */\n      td.item {\n        width: 140px;\n        min-width: 140px\n      }\n\n      th:first-child {\n        min-width: 140px\n      }\n\n      /* soft edge glow shows there is more to scroll sideways */\n      .tablewrap {\n        background:\n          linear-gradient(to right, #161619 30%, rgba(22, 22, 25, 0)) 0 0 / 40px 100% no-repeat local,\n          linear-gradient(to left, #161619 30%, rgba(22, 22, 25, 0)) 100% 0 / 40px 100% no-repeat local,\n          linear-gradient(to right, rgba(146, 164, 177, .22), rgba(146, 164, 177, 0)) 0 0 / 14px 100% no-repeat scroll,\n          linear-gradient(to left, rgba(146, 164, 177, .22), rgba(146, 164, 177, 0)) 100% 0 / 14px 100% no-repeat scroll,\n          #161619\n      }\n    }\n\n    /* ---- spacing (replaces the old <br> tags) ---- */\n    section+section {\n      margin-top: 50px\n    }\n\n    #info h2,\n    #amps h2,\n    #cabs h2 {\n      margin-bottom: 24px\n    }\n\n    .lead p {\n      margin: 0 0 14px\n    }\n\n    .lead p:last-child {\n      margin-bottom: 0\n    }\n\n    .key {\n      margin-top: 28px\n    }\n\n    td.item {\n      overflow-wrap: anywhere\n    }\n\n    nav .wrap {\n      -webkit-overflow-scrolling: touch\n    }\n\n    /* ---- accordion for the Sale Info boxes ---- */\n    .cards {\n      display: flex;\n      flex-direction: column;\n      gap: 8px\n    }\n\n    .card {\n      padding: 0\n    }\n\n    .card summary {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 14px 18px;\n      cursor: pointer;\n      list-style: none;\n      -webkit-tap-highlight-color: transparent\n    }\n\n    .card summary::-webkit-details-marker {\n      display: none\n    }\n\n    .card summary h3 {\n      margin: 0\n    }\n\n    .card summary::after {\n      content: \"\";\n      flex: none;\n      width: 8px;\n      height: 8px;\n      border-right: 2px solid var(--accent);\n      border-bottom: 2px solid var(--accent);\n      transform: rotate(45deg) translate(-2px, -2px);\n      transition: transform .2s\n    }\n\n    .card[open] summary::after {\n      transform: rotate(-135deg) translate(-2px, -2px)\n    }\n\n    .card summary:hover {\n      background: rgba(255, 255, 255, .025)\n    }\n\n    .card summary:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: -2px;\n      border-radius: 8px\n    }\n\n    .card[open] {\n      border-color: rgba(146, 164, 177, .45)\n    }\n\n    .card-body {\n      padding: 2px 18px 16px;\n      max-width: 90ch\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      .card summary::after {\n        transition: none\n      }\n    }\n\n    /* ---- sold items ---- */\n    tr.sold td.item {\n      color: var(--muted);\n      text-decoration: line-through;\n      text-decoration-color: rgba(155, 151, 142, .5)\n    }\n\n    tr.sold td.notes {\n      color: var(--muted)\n    }\n\n    td.soldtag {\n      font: 600 14px var(--head);\n      letter-spacing: .12em;\n      color: var(--muted)\n    }\n\n    tr.sold .btn,\n    tr.sold .pill {\n      opacity: .55\n    }\n\n    .key h3 {\n      margin-bottom: 16px\n    }\n\n    /* ---- key + about side by side ---- */\n    .info-row {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 12px;\n      margin-top: 28px;\n      align-items: stretch\n    }\n\n    .info-row .key {\n      margin-top: 0\n    }\n\n    .about p {\n      margin: 0 0 8px\n    }\n\n    .about p:last-child {\n      margin-bottom: 0\n    }\n\n    @media (max-width:820px) {\n      .info-row {\n        grid-template-columns: 1fr\n      }\n    }\n\n    /* ---- centred columns: Price, Video, Pics, Shipping ---- */\n    th:nth-child(n+2):nth-child(-n+5),\n    td:nth-child(n+2):nth-child(-n+5) {\n      text-align: center\n    }\n\n    /* ---- text above each table matches accordion text ---- */\n    section>p {\n      font-size: 14.5px;\n      line-height: 1.5\n    }\n\n    /* ---- icon links (play video / view pics) ---- */\n    a.ico {\n      display: block;\n      width: fit-content;\n      line-height: 0;\n      margin: 0 auto;\n      border-radius: 4px\n    }\n\n    /* two videos: stacked, with a little space between */\n    a.ico+a.ico {\n      margin-top: 18px\n    }\n\n    a.ico img {\n      display: block;\n      width: 22px;\n      height: 16px;\n      transition: transform .15s, filter .15s\n    }\n\n    a.ico:hover img {\n      transform: scale(1.35);\n      filter: brightness(1.2)\n    }\n\n    tr.sold a.ico {\n      opacity: .45\n    }\n\n    @media (pointer: coarse) {\n      a.ico {\n        padding: 4px 3px\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      a.ico img {\n        transition: none\n      }\n    }\n\n    .textlink {\n      color: var(--accent);\n      text-decoration: underline;\n      text-underline-offset: 3px;\n      transition: color .15s, text-shadow .15s\n    }\n\n    .textlink:hover {\n      color: #dbe5ec;\n      text-shadow: 0 0 8px rgba(146, 164, 177, .9), 0 0 18px rgba(146, 164, 177, .5)\n    }\n\n    /* sold rows: hide video, pics and shipping contents */\n    tr.sold td:nth-child(n+3):nth-child(-n+5)>* {\n      visibility: hidden\n    }\n\n\n    /* ---- responsive listings and accessibility refinements ---- */\n    section[id] {\n      scroll-margin-top: 72px;\n    }\n\n    nav a:focus-visible,\n    .card summary:focus-visible,\n    a.ico:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 3px;\n    }\n\n    .tablewrap:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 3px;\n    }\n\n    @media (max-width: 680px) {\n      .wrap {\n        padding-left: max(12px, env(safe-area-inset-left));\n        padding-right: max(12px, env(safe-area-inset-right));\n      }\n\n      section {\n        padding-top: 30px;\n      }\n\n      section+section {\n        margin-top: 38px;\n      }\n\n      .tablewrap {\n        border: 0;\n        border-radius: 0;\n        overflow: visible;\n        background: transparent;\n      }\n\n      table {\n        display: block;\n        width: 100%;\n        min-width: 0;\n        border-collapse: separate;\n      }\n\n      thead {\n        position: absolute;\n        width: 1px;\n        height: 1px;\n        padding: 0;\n        margin: -1px;\n        overflow: hidden;\n        clip: rect(0, 0, 0, 0);\n        white-space: nowrap;\n        border: 0;\n      }\n\n      tbody {\n        display: grid;\n        gap: 10px;\n      }\n\n      tbody tr {\n        display: grid;\n        grid-template-columns: repeat(3, minmax(0, 1fr));\n        grid-template-areas:\n          \"item item price\"\n          \"video pics shipping\"\n          \"notes notes notes\";\n        min-width: 0;\n        overflow: hidden;\n        border: 1px solid var(--line);\n        border-radius: 8px;\n        background: var(--surface);\n      }\n\n      tbody td {\n        min-width: 0;\n        padding: 9px 10px;\n        border-bottom: 1px solid var(--line);\n        font-size: 13px;\n      }\n\n      td.item {\n        grid-area: item;\n        position: static;\n        width: auto;\n        min-width: 0;\n        background: transparent;\n        box-shadow: none;\n        font-size: 14px;\n        line-height: 1.35;\n        overflow-wrap: anywhere;\n      }\n\n      td.price {\n        grid-area: price;\n        align-self: start;\n        padding-left: 4px;\n        text-align: right;\n        font-size: 17px;\n      }\n\n      td:nth-child(3) {\n        grid-area: video;\n      }\n\n      td:nth-child(4) {\n        grid-area: pics;\n      }\n\n      td:nth-child(5) {\n        grid-area: shipping;\n      }\n\n      td:nth-child(3),\n      td:nth-child(4),\n      td:nth-child(5) {\n        display: flex;\n        min-height: 42px;\n        align-items: center;\n        justify-content: center;\n        padding: 6px 4px;\n      }\n\n      td.notes {\n        grid-area: notes;\n        min-width: 0;\n        padding: 10px;\n        overflow-wrap: anywhere;\n        font-size: 13px;\n        line-height: 1.5;\n      }\n\n      tr.sold td:nth-child(3),\n      tr.sold td:nth-child(4),\n      tr.sold td:nth-child(5) {\n        display: none;\n      }\n\n      tr.sold td.notes {\n        border-bottom: 0;\n      }\n\n      tbody tr:hover {\n        background: var(--surface);\n      }\n\n      tbody tr:hover td.item {\n        background: transparent;\n      }\n\n      .info-row {\n        gap: 10px;\n      }\n\n      .key dl {\n        grid-template-columns: auto minmax(0, 1fr);\n        gap: 8px 10px;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n\n      *,\n      *::before,\n      *::after {\n        scroll-behavior: auto !important;\n        animation-duration: 0.01ms !important;\n        animation-iteration-count: 1 !important;\n        transition-duration: 0.01ms !important;\n      }\n    }\n\n    /* ---- 3 pages: only the page named in the address is shown ---- */\n    html.js section.page {\n      display: none\n    }\n\n    html[data-page=\"info\"] #info,\n    html[data-page=\"amps\"] #amps,\n    html[data-page=\"cabs\"] #cabs {\n      display: block\n    }\n\n    #amps,\n    #cabs {\n      padding-bottom: max(48px, calc(env(safe-area-inset-bottom) + 24px))\n    }\n\n    nav a[aria-current=\"page\"] {\n      color: var(--text);\n      border-color: var(--accent)\n    }\n\n    /* ---- Amps and Cabs: picture grid ---- */\n    .gear-grid {\n      /* two settings you can change:\n         --thumb-ratio : shape of the grid pictures (4 / 3 wide, 1 / 1 square, 3 / 2 wider)\n         --thumb-fit   : cover = fills the box and crops edges, contain = shows the whole photo */\n      --thumb-ratio: 4 / 3;\n      --thumb-fit: cover;\n      list-style: none;\n      margin: 18px 0 0;\n      padding: 0;\n      display: grid;\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n      gap: 18px 14px\n    }\n\n    .gear {\n      margin: 0;\n      min-width: 0\n    }\n\n    .gear-link {\n      display: block;\n      width: 100%;\n      margin: 0;\n      padding: 8px;\n      font: inherit;\n      color: inherit;\n      text-align: left;\n      text-decoration: none;\n      background: transparent;\n      border: 1px solid rgba(255, 255, 255, .1);\n      border-radius: 10px;\n      cursor: pointer;\n      -webkit-tap-highlight-color: transparent;\n      transition: background .18s, border-color .18s, transform .18s\n    }\n\n    .gear-link:hover,\n    .gear-link:focus-visible {\n      background: var(--surface);\n      border-color: var(--accent);\n      transform: translateY(-2px)\n    }\n\n    .gear-link:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 2px\n    }\n\n    .gear-img {\n      position: relative;\n      display: block;\n      aspect-ratio: var(--thumb-ratio);\n      overflow: hidden;\n      border-radius: 7px;\n      background: var(--surface2)\n    }\n\n    .gear-img img {\n      display: block;\n      width: 100%;\n      height: 100%;\n      object-fit: var(--thumb-fit);\n      transition: transform .35s ease, filter .18s\n    }\n\n    .gear-link:hover .gear-img img,\n    .gear-link:focus-visible .gear-img img {\n      transform: scale(1.04);\n      filter: brightness(1.08)\n    }\n\n    .gear-name {\n      display: -webkit-box;\n      -webkit-box-orient: vertical;\n      -webkit-line-clamp: 2;\n      line-clamp: 2;\n      overflow: hidden;\n      margin-top: 10px;\n      font: 600 16px/1.35 var(--body);\n      color: var(--text)\n    }\n\n    .gear-price {\n      display: block;\n      margin-top: 2px;\n      font: 600 19px var(--head);\n      letter-spacing: .02em;\n      color: var(--price);\n      font-variant-numeric: tabular-nums\n    }\n\n    /* ---- sold cards (class \"sold\" is added by the Excel formula when the price is SOLD) ----\n       they stay in their place in the list, the picture goes grey, a SOLD banner sits across the\n       bottom of the picture, and the price line is hidden. The name stays as it is. */\n    .gear.sold {\n      --sold-bar: rgba(154, 42, 42, .92)\n    }\n\n    .gear.sold .gear-img img,\n    .gear.sold .gear-link:hover .gear-img img,\n    .gear.sold .gear-link:focus-visible .gear-img img {\n      filter: grayscale(1) brightness(.55)\n    }\n\n    .gear.sold .gear-img::after {\n      content: 'SOLD';\n      position: absolute;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      padding: 7px 0 6px;\n      text-align: center;\n      text-indent: .22em;\n      font: 700 19px/1 var(--head);\n      letter-spacing: .22em;\n      color: #fff;\n      background: var(--sold-bar)\n    }\n\n    /* hidden but still taking up its space, so the card keeps the same size as the others */\n    .gear.sold .gear-price {\n      visibility: hidden\n    }\n\n    /* sold cards can't be clicked or hovered (the script also removes their link) */\n    .gear.sold .gear-link {\n      pointer-events: none;\n      cursor: default\n    }\n\n    /* ---- pending cards (set class=\"gear pending\" on the card) ----\n       the price stays in the HTML but the word PENDING is shown in its place,\n       in the grid and in the lightbox. Everything else works as normal. */\n    .gear.pending .gear-price {\n      position: relative;\n      visibility: hidden\n    }\n\n    .gear.pending .gear-price::after {\n      content: 'PENDING';\n      position: absolute;\n      left: 0;\n      top: 0;\n      visibility: visible;\n      white-space: nowrap;\n      letter-spacing: .08em;\n      color: var(--accent)\n    }\n\n    .lb.is-pending .lb-price {\n      letter-spacing: .08em;\n      color: var(--accent)\n    }\n\n    @media (max-width: 1000px) {\n      .gear-grid {\n        grid-template-columns: repeat(3, minmax(0, 1fr))\n      }\n    }\n\n    @media (max-width: 680px) {\n      .gear-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n        gap: 12px 8px\n      }\n\n      .gear-link {\n        padding: 6px\n      }\n\n      .gear-name {\n        font-size: 14px;\n        margin-top: 8px\n      }\n\n      .gear-price {\n        font-size: 17px\n      }\n\n      .gear.sold .gear-img::after {\n        font-size: 15px;\n        padding: 6px 0 5px\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n\n      .gear-link,\n      .gear-img img {\n        transition: none\n      }\n\n      .gear-link:hover,\n      .gear-link:focus-visible,\n      .gear-link:hover .gear-img img,\n      .gear-link:focus-visible .gear-img img {\n        transform: none\n      }\n    }\n\n    /* ---- photo viewer (lightbox) ---- */\n    html.lb-open {\n      overflow: hidden\n    }\n\n    .lb {\n      position: fixed;\n      inset: 0;\n      width: 100%;\n      height: 100%;\n      max-width: none;\n      max-height: none;\n      margin: 0;\n      padding: 0;\n      border: 0;\n      background: rgba(8, 8, 10, .95);\n      color: var(--text);\n      -webkit-backdrop-filter: blur(10px);\n      backdrop-filter: blur(10px);\n      overflow: hidden\n    }\n\n    .lb[open] {\n      display: flex;\n      flex-direction: column;\n      animation: lb-in .2s ease\n    }\n\n    .lb::backdrop {\n      background: transparent\n    }\n\n    @keyframes lb-in {\n      from {\n        opacity: 0\n      }\n\n      to {\n        opacity: 1\n      }\n    }\n\n    .lb-top {\n      position: relative;\n      flex: none;\n      display: flex;\n      flex: none;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 14px max(18px, env(safe-area-inset-right)) 6px max(18px, env(safe-area-inset-left))\n    }\n\n    .lb-title {\n      font: 600 18px var(--head);\n      letter-spacing: .1em;\n      text-transform: uppercase;\n      color: var(--text);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis\n    }\n\n    .lb-stage {\n      position: relative;\n      flex: 1;\n      min-height: 0;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 0 84px;\n      touch-action: pan-y\n    }\n\n    .lb-fig {\n      position: relative;\n      margin: 0;\n      max-width: 100%;\n      max-height: 100%;\n      display: flex;\n      align-items: center;\n      justify-content: center\n    }\n\n    .lb-img {\n      display: block;\n      max-width: 100%;\n      /* --lb-info is set by the script to the height of the text panel below the photo */\n      max-height: calc(100vh - var(--lb-info, 150px) - 120px);\n      max-height: calc(100dvh - var(--lb-info, 150px) - 120px);\n      width: auto;\n      height: auto;\n      object-fit: contain;\n      border-radius: 6px;\n      box-shadow: 0 18px 60px rgba(0, 0, 0, .6);\n      opacity: 0;\n      transition: opacity .15s linear;\n      user-select: none;\n      -webkit-user-drag: none\n    }\n\n    .lb-img.ready {\n      opacity: 1\n    }\n\n    .lb-err {\n      display: none;\n      margin: 0;\n      color: var(--muted);\n      font-size: 15px;\n      text-align: center\n    }\n\n    .lb.error .lb-err {\n      display: block\n    }\n\n    .lb-count {\n      position: absolute;\n      left: 50%;\n      top: 14px;\n      transform: translateX(-50%);\n      white-space: nowrap;\n      padding: 0;\n      font: 600 15px var(--head);\n      line-height: 46px;\n      letter-spacing: .16em;\n      color: var(--muted)\n    }\n\n    .lb-btn {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      width: 46px;\n      height: 46px;\n      padding: 0;\n      border-radius: 50%;\n      border: 1px solid rgba(255, 255, 255, .18);\n      background: rgba(255, 255, 255, .07);\n      color: var(--accent);\n      cursor: pointer;\n      -webkit-tap-highlight-color: transparent;\n      transition: background .15s, transform .15s, border-color .15s, color .15s\n    }\n\n    .lb-btn svg {\n      width: 22px;\n      height: 22px;\n      fill: none;\n      stroke: currentColor;\n      stroke-width: 2.2;\n      stroke-linecap: round;\n      stroke-linejoin: round\n    }\n\n    .lb-btn:hover {\n      background: rgba(146, 164, 177, .2);\n      border-color: var(--accent);\n      color: #dbe5ec;\n      transform: scale(1.08)\n    }\n\n    .lb-btn:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 3px\n    }\n\n    .lb-nav {\n      position: absolute;\n      top: 50%;\n      margin-top: -23px;\n      z-index: 2\n    }\n\n    .lb-prev {\n      left: max(18px, env(safe-area-inset-left))\n    }\n\n    .lb-next {\n      right: max(18px, env(safe-area-inset-right))\n    }\n\n    /* text panel under the photo: price, shipping, videos, description */\n    .lb-info {\n      flex: none;\n      width: 100%;\n      max-width: 900px;\n      /* the 34px at the bottom is the space the counter used to take, which keeps the photo in the same place;\n         the script then lifts this panel up so it sits just under the photo */\n      margin: 0 auto 34px;\n      padding: 0 max(18px, env(safe-area-inset-left)) max(14px, env(safe-area-inset-bottom));\n      max-height: 38vh;\n      max-height: 38dvh;\n      overflow-y: auto;\n      overscroll-behavior: contain\n    }\n\n    .lb-meta {\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 8px 14px;\n      padding: 4px 0 8px\n    }\n\n    .lb-price {\n      font: 600 26px var(--head);\n      letter-spacing: .02em;\n      color: var(--price)\n    }\n\n    .lb-videos {\n      display: inline-flex;\n      align-items: center;\n      gap: 10px\n    }\n\n    .lb-videos a.ico,\n    .lb-videos a.ico+a.ico {\n      margin: 0\n    }\n\n    /* ---- lightbox: TERMS pill, clickable shipping pill, and the Key popup ---- */\n    .lb-pills {\n      display: inline-flex;\n      align-items: center;\n      gap: 8px\n    }\n\n    .pill.terms {\n      color: var(--accent);\n      background: rgba(146, 164, 177, .1);\n      border-color: rgba(146, 164, 177, .4);\n      text-decoration: none\n    }\n\n    .lb-pills .pill {\n      cursor: pointer;\n      transition: transform .15s ease\n    }\n\n    .lb-pills .pill:hover,\n    .lb-pills .pill:focus-visible {\n      transform: scale(1.15)\n    }\n\n    .lb-pills .pill:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: 2px\n    }\n\n    .lb-pop {\n      position: absolute;\n      inset: 0;\n      z-index: 10;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 20px;\n      background: rgba(0, 0, 0, .72);\n      cursor: pointer;\n      animation: lb-in .15s ease\n    }\n\n    .lb-pop[hidden] {\n      display: none\n    }\n\n    .lb-pop-box {\n      position: relative;\n      width: min(460px, 100%);\n      box-shadow: 0 14px 44px rgba(0, 0, 0, .65)\n    }\n\n    .lb-pop-box .key {\n      margin: 0;\n      border-color: var(--accent)\n    }\n\n    .lb-pop-x {\n      position: absolute;\n      top: 8px;\n      right: 8px;\n      width: 38px;\n      height: 38px;\n      color: #fff;\n      border-color: rgba(255, 255, 255, .5);\n      background: rgba(255, 255, 255, .12)\n    }\n\n    /* video slide: the main photo, dimmed, with a play button and label. Clicking loads the YouTube player in its place. */\n    .lb-play {\n      --btn-w: 92px;\n      position: absolute;\n      inset: 0;\n      z-index: 1;\n      display: block;\n      width: 100%;\n      margin: 0;\n      padding: 0;\n      font: inherit;\n      color: #fff;\n      background: rgba(0, 0, 0, .5);\n      border: 0;\n      border-radius: 6px;\n      cursor: pointer;\n      -webkit-tap-highlight-color: transparent\n    }\n\n    .lb-play[hidden] {\n      display: none\n    }\n\n    .lb-play svg {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      width: var(--btn-w);\n      height: auto;\n      transform: translate(-50%, -50%);\n      filter: drop-shadow(0 4px 16px rgba(0, 0, 0, .6));\n      transition: transform .15s ease\n    }\n\n    .lb-play-text {\n      position: absolute;\n      left: 0;\n      right: 0;\n      /* sits just under the button, which stays exactly in the centre */\n      top: calc(50% + var(--btn-w) * 24 / 68 + 12px);\n      text-align: center;\n      font: 600 20px/1 var(--head);\n      letter-spacing: .16em;\n      text-indent: .16em;\n      text-shadow: 0 2px 10px rgba(0, 0, 0, .8)\n    }\n\n    .lb-play .bg {\n      fill: #e62117;\n      transition: fill .15s\n    }\n\n    .lb-play:hover svg,\n    .lb-play:focus-visible svg {\n      transform: translate(-50%, -50%) scale(1.12)\n    }\n\n    .lb-play:hover .bg,\n    .lb-play:focus-visible .bg {\n      fill: #ff1a0d\n    }\n\n    .lb-play:focus-visible {\n      outline: 2px solid var(--accent);\n      outline-offset: -2px\n    }\n\n    /* the YouTube player, filling the same space as the photo */\n    .lb-embed {\n      position: absolute;\n      inset: 0;\n      z-index: 1;\n      width: 100%;\n      height: 100%;\n      border: 0;\n      border-radius: 6px;\n      background: #000\n    }\n\n    .lb-notes {\n      margin: 0;\n      font-size: 15px;\n      line-height: 1.5;\n      color: #cfcbc2;\n      overflow-wrap: anywhere\n    }\n\n    @media (max-width: 1150px) {\n      .lb-count {\n        position: static;\n        transform: none;\n        line-height: normal;\n        margin-left: auto;\n        text-align: right\n      }\n    }\n\n    .lb.nophoto .lb-stage,\n    .lb.nophoto .lb-count {\n      display: none\n    }\n\n    .lb.nophoto .lb-info {\n      margin: auto\n    }\n\n    .lb.single .lb-nav,\n    .lb.single .lb-count {\n      display: none\n    }\n\n    @media (max-width:700px) {\n      .lb-stage {\n        padding: 0 8px\n      }\n\n      .lb-btn {\n        width: 42px;\n        height: 42px\n      }\n\n      .lb-nav {\n        margin-top: -21px;\n        background: rgba(10, 10, 10, .55);\n        -webkit-backdrop-filter: blur(4px);\n        backdrop-filter: blur(4px)\n      }\n\n      .lb-prev {\n        left: 10px\n      }\n\n      .lb-next {\n        right: 10px\n      }\n\n      .lb-title {\n        font-size: 16px\n      }\n\n      .lb-price {\n        font-size: 22px\n      }\n\n      .lb-play {\n        --btn-w: 72px\n      }\n\n      .lb-play-text {\n        font-size: 16px\n      }\n\n      .lb-notes {\n        font-size: 14px\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n\n      .lb[open],\n      .lb-pop {\n        animation: none\n      }\n\n      .lb-img,\n      .lb-btn,\n      .lb-play svg,\n      .lb-play .bg,\n      .lb-pills .pill {\n        transition: none\n      }\n    }\n\n    /* ---- General card: closing paragraph ----\n       margin-top = gap above it (was a <br>); padding-left lines it up with the bullet text */\n    .card p.closing {\n      margin-top: 18px;\n      padding-left: 4px;\n    }\n\n    /* ---- phones: two video icons sit side by side, level with each other ---- */\n    @media (max-width: 680px) {\n      tbody td:nth-child(3) {\n        gap: 16px;\n      }\n\n      tbody td:nth-child(3) a.ico,\n      tbody td:nth-child(3) a.ico+a.ico {\n        margin: 0;\n      }\n    }\n\n    /* ---- grid: hover slideshow (photos fade in over the main picture) ---- */\n    .gear-img .gear-slide {\n      position: absolute;\n      inset: 0;\n      opacity: 0;\n      will-change: opacity;\n      transition: opacity .25s linear, transform .35s ease, filter .18s\n    }\n\n    .gear-img .gear-slide.on {\n      opacity: 1\n    }\n\n    /* ---- lightbox: small play video icons, 30% larger (was 22 x 16) ---- */\n    .lb-videos a.ico img {\n      width: 28.6px;\n      height: 20.8px\n    }\n\n    /* ---- lightbox: copy of the previous photo, which fades out during a change ---- */\n    .lb-ghost {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      border-radius: 6px;\n      pointer-events: none;\n      transition: opacity .15s linear\n    }\n\n    /* the darkening and play button fade in over the same 150ms */\n    .lb-play {\n      animation: lb-in .15s linear\n    }\n\n    /* ---- lightbox: magnifier (mouse and trackpad only) ---- */\n    @media (hover: hover) and (pointer: fine) {\n      .lb-img.ready {\n        cursor: zoom-in\n      }\n\n      .lb-img.ready.zoomed {\n        cursor: zoom-out\n      }\n    }\n\n    /* =====================================================\n       PHONES AND TABLETS\n       ===================================================== */\n\n    /* gestures on the photo are handled by the script (pinch, double-tap, drag, swipe) */\n    .lb-stage {\n      touch-action: none;\n      -webkit-user-select: none;\n      user-select: none\n    }\n\n    /* stops quick repeated taps from zooming the whole page */\n    nav a,\n    button,\n    .gear-link,\n    .lb-pills .pill,\n    .lb-videos a {\n      touch-action: manipulation\n    }\n\n    /* the close and arrow buttons must never get squashed; keep clear of the notch */\n    .lb-btn {\n      flex: none\n    }\n\n    .lb-title {\n      flex: 1;\n      min-width: 0\n    }\n\n    .lb-top {\n      padding-top: max(14px, env(safe-area-inset-top))\n    }\n\n    /* long item names wrap onto two lines instead of being cut off */\n    @media (max-width: 500px) {\n      .lb-title {\n        white-space: normal;\n        display: -webkit-box;\n        -webkit-box-orient: vertical;\n        -webkit-line-clamp: 2;\n        font-size: 14px;\n        line-height: 1.25\n      }\n    }\n\n    /* bigger tap targets (the pills look the same, only the tappable area grows) */\n    @media (pointer: coarse) {\n      .lb-pills .pill {\n        position: relative\n      }\n\n      .lb-pills .pill::after {\n        content: '';\n        position: absolute;\n        inset: -13px -3px\n      }\n\n      .lb-videos {\n        gap: 4px\n      }\n\n      .lb-videos a.ico {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        width: 44px;\n        height: 44px;\n        padding: 0\n      }\n\n      .lb-pop-x {\n        width: 44px;\n        height: 44px\n      }\n    }\n\n    /* touch screens have no hover, so stop hover effects \"sticking\" after a tap */\n    @media (hover: none) {\n      .gear-link:hover {\n        background: transparent;\n        border-color: rgba(255, 255, 255, .1);\n        transform: none\n      }\n\n      .gear-link:hover .gear-img img {\n        transform: none;\n        filter: none\n      }\n\n      .gear-link:active {\n        background: var(--surface);\n        border-color: var(--accent)\n      }\n\n      .lb-btn:hover {\n        background: rgba(255, 255, 255, .07);\n        border-color: rgba(255, 255, 255, .18);\n        color: var(--accent);\n        transform: none\n      }\n\n      .lb-nav:hover {\n        background: rgba(10, 10, 10, .55)\n      }\n\n      .lb-pills .pill:hover,\n      a.ico:hover img {\n        transform: none\n      }\n    }\n\n    /* phone held sideways: photo on the left, price and description on the right */\n    @media (orientation: landscape) and (max-height: 500px) {\n      .lb[open] {\n        display: grid;\n        grid-template-columns: minmax(0, 1fr) minmax(220px, 34%);\n        grid-template-rows: auto minmax(0, 1fr)\n      }\n\n      .lb-top {\n        grid-column: 1 / -1;\n        padding-top: max(8px, env(safe-area-inset-top));\n        padding-bottom: 4px\n      }\n\n      .lb-stage {\n        grid-column: 1;\n        grid-row: 2;\n        padding: 0 8px 8px max(8px, env(safe-area-inset-left))\n      }\n\n      .lb-img {\n        max-height: calc(100vh - 74px);\n        max-height: calc(100dvh - 74px)\n      }\n\n      .lb-prev {\n        left: max(14px, env(safe-area-inset-left))\n      }\n\n      .lb-next {\n        right: 14px\n      }\n\n      .lb-info {\n        grid-column: 2;\n        grid-row: 2;\n        margin: 0;\n        max-height: none;\n        min-height: 0;\n        padding: 0 max(12px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) 6px\n      }\n\n      .lb.nophoto .lb-info {\n        grid-column: 1 / -1\n      }\n    }\n\n    /* ---- photo correction: add #fix to the end of a photo's address to use this ----\n       brightness below 1 = darker, contrast above 1 = stronger. 1 = no change. */\n    .gear-link .gear-img img[src$=\"#fix\"],\n    .lb .lb-img[src$=\"#fix\"],\n    .lb .lb-ghost[src$=\"#fix\"] {\n      filter: brightness(.85) contrast(1.15)\n    }\n\n    /* Sold status takes priority over the photo correction filter. */\n    .gear.sold .gear-link .gear-img img[src$=\"#fix\"] {\n      filter: grayscale(1) brightness(.55)\n    }\n\n    /* ---- desktop card hover refinements ---- */\n    @media (hover: hover) and (pointer: fine) {\n      .gear-link {\n        position: relative;\n      }\n\n      /* Brand-blue chevron, shown only while the card is highlighted. */\n      .gear-link::after {\n        content: '';\n        position: absolute;\n        right: 17px;\n        bottom: 17px;\n        width: 9px;\n        height: 9px;\n        border-top: 2px solid var(--accent);\n        border-right: 2px solid var(--accent);\n        transform: rotate(45deg) translate(-2px, 2px);\n        opacity: 0;\n        transition: opacity .2s ease, transform .2s ease;\n        pointer-events: none;\n      }\n\n      .gear-link:hover::after,\n      .gear-link:focus-visible::after {\n        opacity: 1;\n        transform: rotate(45deg) translate(0, 0);\n      }\n\n      /* Only cards with a video link receive the hover-only banner. */\n      .gear:has(.gear-detail .d-video a[href]) .gear-img::before {\n        content: 'VIDEO AVAILABLE';\n        position: absolute;\n        z-index: 3;\n        top: 0;\n        left: 0;\n        right: 0;\n        padding: 7px 8px 6px;\n        background: var(--accent);\n        color: #08090a;\n        text-align: center;\n        font: 700 13.75px/1.2 var(--head);\n        letter-spacing: .13em;\n        opacity: 0;\n        transition: opacity .2s ease;\n        pointer-events: none;\n      }\n\n      .gear:has(.gear-detail .d-video a[href]) .gear-link:hover .gear-img::before,\n      .gear:has(.gear-detail .d-video a[href]) .gear-link:focus-visible .gear-img::before {\n        opacity: 1;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n\n      .gear-link::after,\n      .gear.has-video .gear-img::before {\n        transition: none;\n      }\n    }\n\n    /* Key box: hidden on the Sale Info page. It stays in the HTML because the\n       PICKUP / PACK popup in the photo viewer copies it. */\n    #info .info-row {\n      display: none\n    }\n\n    /* hide the photo behind a playing video, so it can't show around the edges */\n    .lb-fig:has(.lb-embed) .lb-img {\n      visibility: hidden\n    }\n\n    /* ---- Sale Info picture carousel ---- */\n    .hero {\n      position: relative;\n      display: block;\n      overflow: hidden;\n      border-radius: 8px;\n      isolation: isolate\n    }\n\n    .hero img {\n      position: relative;\n      display: block;\n      width: 100%;\n      height: auto;\n      transform: scale(1.012);\n      opacity: 0\n    }\n\n    /* photos 2 to 10 sit on top of the first, which sets the size */\n    .hero img+img {\n      position: absolute;\n      inset: 0;\n      height: 100%;\n      object-fit: cover\n    }\n\n    .hero img.prev {\n      opacity: 1;\n      z-index: 1\n    }\n\n    .hero img.on {\n      opacity: 1;\n      z-index: 2;\n      transition: opacity .3s linear\n    }\n\n    /* Cabs page: 3 columns on wide screens */\n    @media (min-width: 1001px) {\n      #cabs .gear-grid {\n        grid-template-columns: repeat(3, minmax(0, 1fr))\n      }\n    }\n\n    /* Cabs page: tall pictures, 3 wide x 4 high */\n    #cabs .gear-grid {\n      --thumb-ratio: 3 / 4;\n    }\n\n    /* ---- swipe in the photo viewer: the neighbouring photos ---- */\n    .lb-stage.sliding {\n      overflow: hidden\n    }\n\n    .lb-peek {\n      position: absolute;\n      inset: 0;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      pointer-events: none\n    }\n\n    .lb-peek img {\n      max-width: calc(100% - 168px);\n      max-height: calc(100vh - var(--lb-info, 150px) - 120px);\n      max-height: calc(100dvh - var(--lb-info, 150px) - 120px);\n      border-radius: 6px\n    }\n\n    .lb .lb-peek img[src$=\"#fix\"] {\n      filter: brightness(.85) contrast(1.15)\n    }\n\n    @media (max-width: 700px) {\n      .lb-peek img {\n        max-width: calc(100% - 16px)\n      }\n    }\n\n    @media (orientation: landscape) and (max-height: 500px) {\n      .lb-peek {\n        bottom: 8px\n      }\n\n      .lb-peek img {\n        max-width: calc(100% - 16px);\n        max-height: calc(100vh - 74px);\n        max-height: calc(100dvh - 74px)\n      }\n    }\n\n    /* =====================================================\n       PHONES: all text 20% larger, smaller gap under the carousel\n       ===================================================== */\n    @media (max-width: 680px), (orientation: landscape) and (max-height: 500px) and (pointer: coarse) {\n      :root {\n        --ts: 1.2;\n        --hero-gap: 94px\n      }\n\n      body { font-size: 19.2px }\n      nav a { font-size: 21.6px }\n      .lead, .card, .key, section>p { font-size: 17.4px }\n      section>p span, section>span { font-size: 16.8px !important }\n      .card h3, .key h3 { font-size: 20.4px }\n      .pill { font-size: 14.4px }\n      .callout { font-size: 16.8px }\n      .gear-name { font-size: 16.8px }\n      .gear-price { font-size: 20.4px }\n      .gear.sold .gear-img::after { font-size: 18px }\n      .lb-title { font-size: 16.8px }\n      .lb-count { font-size: 18px }\n      .lb-price { font-size: 26.4px }\n      .lb-notes { font-size: 16.8px }\n      .lb-play-text { font-size: 19.2px }\n      .lb-err { font-size: 18px }\n    }\n\n    @media (min-width: 501px) and (max-width: 680px) {\n      .lb-title { font-size: 19.2px }\n    }\n  \n/* single item page: nothing behind the viewer, so no close button */\n.lb-close { visibility: hidden }\n.lb:focus { outline: none }\n";
  var html = "<section id=\"info\" hidden><div class=\"key\">\n          <h3>Key</h3>\n          <dl>\n            <dt><span class=\"pill pickup\">PICKUP</span></dt>\n            <dd>Pickup from NSW 2774, or I can drop off at Pack & Send.</dd>\n            <dt><span class=\"pill pack\">PACK</span></dt>\n            <dd>I'm willing to pack it, you organise a courier pickup.</dd>\n          </dl></div></section>\n<dialog id=\"lightbox\" class=\"lb\" aria-label=\"Photo viewer\" data-lenis-prevent>\n    <div class=\"lb-top\">\n      <div class=\"lb-title\"></div>\n      <div class=\"lb-count\" aria-live=\"polite\"></div>\n      <button type=\"button\" class=\"lb-btn lb-close\" aria-label=\"Close photo viewer\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n          <path d=\"M6 6l12 12M18 6L6 18\" />\n        </svg>\n      </button>\n    </div>\n    <div class=\"lb-stage\">\n      <button type=\"button\" class=\"lb-btn lb-nav lb-prev\" aria-label=\"Previous photo\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n          <path d=\"M15 5l-7 7 7 7\" />\n        </svg>\n      </button>\n      <figure class=\"lb-fig\">\n        <img class=\"lb-img\" alt=\"\" draggable=\"false\">\n        <button type=\"button\" class=\"lb-play\" hidden>\n          <svg viewBox=\"0 0 68 48\" aria-hidden=\"true\">\n            <rect class=\"bg\" x=\"1\" y=\"1\" width=\"66\" height=\"46\" rx=\"13\" />\n            <path d=\"M27 14l19 10-19 10z\" fill=\"#fff\" />\n          </svg>\n          <span class=\"lb-play-text\"></span>\n        </button>\n        <p class=\"lb-err\">Sorry, this photo couldn&rsquo;t be loaded.</p>\n      </figure>\n      <button type=\"button\" class=\"lb-btn lb-nav lb-next\" aria-label=\"Next photo\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n          <path d=\"M9 5l7 7-7 7\" />\n        </svg>\n      </button>\n    </div>\n    <div class=\"lb-info\">\n      <div class=\"lb-meta\">\n        <span class=\"lb-price\"></span>\n        <span class=\"lb-pills\">\n          <span class=\"lb-ship\"></span>\n        </span>\n        <span class=\"lb-videos\"></span>\n      </div>\n      <p class=\"lb-notes\"></p>\n    </div>\n    <div class=\"lb-pop\" hidden>\n      <div class=\"lb-pop-box\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Key\">\n        <button type=\"button\" class=\"lb-btn lb-pop-x\" aria-label=\"Close key\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M6 6l12 12M18 6L6 18\" />\n          </svg>\n        </button>\n        <div class=\"lb-pop-body\"></div>\n      </div>\n    </div>\n  </dialog>";

  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap";
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(font);
  document.head.appendChild(style);
  document.body.insertAdjacentHTML('beforeend', html);

  var dlg = document.getElementById('lightbox');
  dlg.tabIndex = -1;
  dlg.close = function () {}; // the viewer stays open: there is no main page to go back to
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); });
})();

// ---- the photo viewer, copied from the main site ----

    // Photo viewer: clicking a grid card opens its photos one at a time, with the price,
    // shipping, videos and description underneath.
    (function () {
      var dlg = document.getElementById('lightbox');
      if (!dlg || typeof dlg.showModal !== 'function') return;

      var img = dlg.querySelector('.lb-img');
      var title = dlg.querySelector('.lb-title');
      var count = dlg.querySelector('.lb-count');
      var stage = dlg.querySelector('.lb-stage');
      var info = dlg.querySelector('.lb-info');
      var priceEl = dlg.querySelector('.lb-price');
      var shipEl = dlg.querySelector('.lb-ship');
      var videosEl = dlg.querySelector('.lb-videos');
      var notesEl = dlg.querySelector('.lb-notes');
      var pop = dlg.querySelector('.lb-pop');
      var popBody = dlg.querySelector('.lb-pop-body');
      var popFrom = null;
      var play = dlg.querySelector('.lb-play');
      var playText = dlg.querySelector('.lb-play-text');
      var fig = dlg.querySelector('.lb-fig');
      var embed = null;

      // YouTube address -> video id (and optional start time); null if it isn't a YouTube video
      function ytInfo(u) {
        try {
          var url = new URL(u);
          var h = url.hostname.replace(/^(www|m)\./, '');
          var id = '';
          if (h === 'youtu.be') id = url.pathname.slice(1).split('/')[0];
          else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
            if (url.pathname === '/watch') id = url.searchParams.get('v') || '';
            else {
              var m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
              if (m) id = m[1];
            }
          }
          if (!/^[\w-]{11}$/.test(id)) return null;
          var t = url.searchParams.get('t') || url.searchParams.get('start') || '';
          var start = 0;
          if (/^\d+$/.test(t)) start = +t;
          else {
            var p = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
            if (p) start = (+p[1] || 0) * 3600 + (+p[2] || 0) * 60 + (+p[3] || 0);
          }
          return { id: id, start: start };
        } catch (err) { return null; }
      }

      // remove the YouTube player (this also stops the sound)
      function clearEmbed() {
        if (embed) { embed.remove(); embed = null; }
      }

      // load the YouTube player over the current (video) slide and start it
      function startVideo() {
        var cur = list[idx];
        if (!cur || !cur.href) return;
        var y = ytInfo(cur.href);
        if (!y) { window.open(cur.href, '_blank', 'noopener'); return; }
        clearEmbed();
        embed = document.createElement('iframe');
        embed.className = 'lb-embed';
        embed.src = 'https://www.youtube-nocookie.com/embed/' + y.id +
          '?autoplay=1&rel=0&playsinline=1' + (y.start ? '&start=' + y.start : '');
        embed.title = name + ' - video';
        embed.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
        embed.allowFullscreen = true;
        embed.referrerPolicy = 'strict-origin-when-cross-origin';
        fig.appendChild(embed);
        play.hidden = true;
      }
      play.addEventListener('click', startVideo);

      // the small video icons next to the price: jump to that video's slide and play it there
      videosEl.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a');
        if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var icons = Array.prototype.slice.call(videosEl.querySelectorAll('a'));
        var slots = [];
        list.forEach(function (s, k) { if (s.href) slots.push(k); });
        var k = slots[icons.indexOf(a)];
        if (k === undefined || !ytInfo(list[k].href)) return; // not a YouTube video: open the link as before
        e.preventDefault();
        show(k);
        startVideo();
      });
      // list = the slides: each is { src: photo address, href: video address (video slides only) }
      var list = [], idx = 0, name = '', token = 0;

      // Key popup: a copy of the Key box from the Sale Info page, so the two always match
      function setBehindInert(on) {
        Array.prototype.forEach.call(dlg.children, function (c) {
          if (c !== pop) c.inert = on;
        });
      }
      function openKey(from) {
        var key = document.querySelector('#info .key');
        if (!key) return;
        popBody.innerHTML = '';
        popBody.appendChild(key.cloneNode(true));
        popFrom = from;
        setBehindInert(true);
        pop.hidden = false;
        pop.querySelector('.lb-pop-x').focus();
      }
      function closeKey() {
        if (pop.hidden) return;
        pop.hidden = true;
        setBehindInert(false);
        if (popFrom && popFrom.isConnected) popFrom.focus();
      }
      // click anywhere on the popup (including the X) closes it
      pop.addEventListener('click', function (e) { e.stopPropagation(); closeKey(); });
      shipEl.addEventListener('click', function (e) {
        var p = e.target.closest('.pill');
        if (p) openKey(p);
      });
      shipEl.addEventListener('keydown', function (e) {
        var p = e.target.closest('.pill');
        if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openKey(p); }
      });

      // copy the card's details into the panel under the photo
      function fill(card) {
        function part(sel) {
          var n = card.querySelector('.gear-detail ' + sel);
          return n ? n.innerHTML : '';
        }
        priceEl.textContent = card.classList.contains('pending')
          ? 'PENDING'
          : card.querySelector('.gear-price').textContent.trim();
        dlg.classList.toggle('is-pending', card.classList.contains('pending'));
        shipEl.innerHTML = part('.d-ship');
        Array.prototype.forEach.call(shipEl.querySelectorAll('.pill'), function (p) {
          p.setAttribute('role', 'button');
          p.setAttribute('tabindex', '0');
          p.setAttribute('aria-haspopup', 'dialog');
        });
        videosEl.innerHTML = part('.d-video');
        notesEl.innerHTML = part('.d-notes');
        info.scrollTop = 0;
      }

      // size the photo so the whole text panel stays on screen
      function fit() {
        dlg.style.setProperty('--lb-info', info.offsetHeight + 'px');
      }

      // lift the text panel up so it sits just under the photo (the photo itself does not move)
      var TUCK_GAP = 18; // px between the bottom of the photo and the price line (change this number to adjust)
      function tuck() {
        info.style.transform = '';
        if (!list.length) return;
        if (window.matchMedia('(orientation: landscape) and (max-height: 500px)').matches) return;
        var f = fig.getBoundingClientRect();
        if (!f.height) return;
        var lift = stage.getBoundingClientRect().bottom - f.bottom - TUCK_GAP;
        lift = Math.max(lift, -20); // never push the panel more than 20px down
        if (Math.round(lift) !== 0) info.style.transform = 'translateY(' + Math.round(-lift) + 'px)';
      }
      img.addEventListener('load', tuck);

      var lastWidth = window.innerWidth;
      window.addEventListener('resize', function () {
        if (!dlg.open) return;
        if (zoomed && window.innerWidth !== lastWidth) setZoom(1);
        if (window.innerWidth !== lastWidth && !slide) dropNeighbours();
        lastWidth = window.innerWidth;
        fit();
        requestAnimationFrame(tuck);
      });

      // zoom for the darkened picture behind a video button. The clip keeps it inside the same frame.
      var VIDEO_ZOOM = [1.12, 1.18]; // first video, second video (change these numbers to adjust)
      function setZoom(z) {
        resetMagnifier();
        img.style.transform = z > 1 ? 'scale(' + z + ')' : '';
        img.style.clipPath = z > 1
          ? 'inset(' + ((1 - 1 / z) * 50) + '% round ' + (6 / z) + 'px)'
          : '';
      }

      // ---- magnifier: click a photo to zoom in, move the mouse to look around, click again to zoom out ----
      var MAG = 3;        // zoom level: 2 = 200%, 1.5 = 150% (change this number to adjust)
      var MAG_TIME = 200; // ms to zoom in or out
      var scale = 1, atX = 0.5, atY = 0.5, zoomed = false, frame = 0, pointer = '';

      // draws the zoomed photo. The clip keeps it inside its original frame.
      function drawMagnifier() {
        if (scale === 1) {
          img.style.transform = img.style.transformOrigin = img.style.clipPath = '';
          return;
        }
        var cut = (1 - 1 / scale) * 100;
        img.style.transformOrigin = (atX * 100) + '% ' + (atY * 100) + '%';
        img.style.transform = 'scale(' + scale + ')';
        img.style.clipPath = 'inset(' + (atY * cut) + '% ' + ((1 - atX) * cut) + '% ' +
          ((1 - atY) * cut) + '% ' + (atX * cut) + '% round ' + (6 / scale) + 'px)';
      }

      function zoomTo(target) {
        cancelAnimationFrame(frame);
        var from = scale, began = performance.now();
        var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        (function tick() {
          var p = still ? 1 : Math.min(1, (performance.now() - began) / MAG_TIME);
          var eased = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
          scale = from + (target - from) * eased;
          drawMagnifier();
          if (p < 1) frame = requestAnimationFrame(tick);
        })();
      }

      // where the mouse is inside the photo's frame: 0 = left or top edge, 1 = right or bottom edge
      function aim(e) {
        var f = fig.getBoundingClientRect();
        atX = Math.min(1, Math.max(0, (e.clientX - f.left - img.offsetLeft) / img.offsetWidth));
        atY = Math.min(1, Math.max(0, (e.clientY - f.top - img.offsetTop) / img.offsetHeight));
      }

      function resetMagnifier() {
        cancelAnimationFrame(frame);
        scale = 1;
        zoomed = false;
        img.classList.remove('zoomed');
        img.style.transformOrigin = '';
      }

      img.addEventListener('pointerdown', function (e) { pointer = e.pointerType; });
      img.addEventListener('click', function (e) {
        // not on touch screens, and not on video slides
        if (pointer !== 'mouse' || !img.classList.contains('ready') || !list[idx] || list[idx].href) return;
        if (!zoomed) aim(e);
        zoomed = !zoomed;
        img.classList.toggle('zoomed', zoomed);
        zoomTo(zoomed ? MAG : 1);
      });
      img.addEventListener('pointermove', function (e) {
        if (!zoomed || e.pointerType !== 'mouse') return;
        aim(e);
        drawMagnifier();
      });

      // crossfade: leave a copy of the current picture on top, fading out, while the new one fades in
      function fadeOutOld() {
        if (!img.classList.contains('ready') || !img.getAttribute('src')) return;
        var g = img.cloneNode(false);
        g.className = 'lb-ghost';
        g.alt = '';
        g.style.width = img.offsetWidth + 'px';
        g.style.height = img.offsetHeight + 'px';
        g.style.transform = 'translate(-50%, -50%) ' + img.style.transform;
        if (!play.hidden) g.style.filter = 'brightness(.5)'; // it was a darkened video slide
        fig.insertBefore(g, play);
        g.getBoundingClientRect(); // makes the browser draw it before the fade starts
        g.style.opacity = '0';
        setTimeout(function () { g.remove(); }, 200);
      }

      function clearGhosts() {
        Array.prototype.forEach.call(fig.querySelectorAll('.lb-ghost'), function (g) { g.remove(); });
      }

      // ---- swipe: the photo follows the finger, with the neighbouring photos beside it ----
      var SLIDE_TIME = 280; // ms to finish the slide after the finger lifts (change this number to adjust)
      var slide = null;   // the swipe in progress
      var ready = null;   // neighbouring photos, prepared before the finger moves
      var queued = 0;     // a quick second swipe made while the first is still gliding
      var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

      // styles that keep the swipe smooth on phones
      var smooth = document.createElement('style');
      smooth.textContent =
        '.lb-peek{will-change:transform;-webkit-backface-visibility:hidden}' +
        '.lb-peek-pic{position:relative;display:flex;justify-content:center;max-width:100%}' +
        '.lb-peek .lb-play{animation:none}' +
        '.lb-stage.sliding .lb-fig{will-change:transform}' +
        '@media (pointer:coarse){' +
        '.lb-stage{overflow:hidden}' +
        '.lb{background:rgba(8,8,10,.98);-webkit-backdrop-filter:none;backdrop-filter:none}' +
        '.lb-img{box-shadow:none}' +
        '.lb-nav{-webkit-backdrop-filter:none;backdrop-filter:none}' +
        '.lb-info{transition:transform .25s ease}}';
      document.head.appendChild(smooth);

      function makePeek(s) {
        var box = document.createElement('div');
        var wrap = document.createElement('div');
        var pic = new Image();
        box.className = 'lb-peek';
        wrap.className = 'lb-peek-pic';
        pic.alt = '';
        pic.src = s.src;
        if (pic.decode) pic.decode().catch(function () { });
        wrap.appendChild(pic);
        if (s.href) { // video slide: zoomed main photo with its own darkening and play button
          pic.style.transform = 'scale(' + s.zoom + ')';
          pic.style.clipPath = 'inset(' + ((1 - 1 / s.zoom) * 50) + '% round ' + (6 / s.zoom) + 'px)';
          var btn = play.cloneNode(true);
          btn.hidden = false;
          btn.tabIndex = -1;
          btn.querySelector('.lb-play-text').textContent = s.label;
          wrap.appendChild(btn);
        }
        box.appendChild(wrap);
        return box;
      }

      function place(dx) {
        ready.prev.style.transform = 'translate3d(' + (dx - ready.w) + 'px,0,0)';
        ready.next.style.transform = 'translate3d(' + (dx + ready.w) + 'px,0,0)';
      }

      function dropNeighbours() {
        if (!ready) return;
        ready.prev.remove();
        ready.next.remove();
        ready = null;
      }

      // put the previous and next photos just off each side of the screen
      function prepare() {
        var n = list.length;
        dropNeighbours();
        if (n < 2 || !dlg.open) return;
        ready = {
          idx: idx, w: stage.clientWidth + 16,
          prev: makePeek(list[(idx - 1 + n) % n]), next: makePeek(list[(idx + 1) % n])
        };
        place(0);
        stage.appendChild(ready.prev);
        stage.appendChild(ready.next);
      }

      function moveSlide(dx) {
        slide.dx = dx;
        fig.style.transform = 'translate3d(' + dx + 'px,0,0)';
        place(dx);
      }

      function startSlide() {
        clearGhosts();
        if (!ready || ready.idx !== idx || ready.w !== stage.clientWidth + 16) prepare();
        stage.classList.add('sliding');
        slide = { w: ready.w, dx: 0, timer: 0, settling: false };
      }

      // dir: 1 = next photo, -1 = previous, 0 = spring back. speed = how fast the finger was moving
      function settle(dir, speed) {
        var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var left = Math.abs(-dir * slide.w - slide.dx);
        // a fast flick glides in faster than a slow drag
        var time = still ? 0 : Math.round(Math.min(360, Math.max(220, left / Math.max(Math.abs(speed || 0), 1))));
        slide.settling = true;
        [fig, ready.prev, ready.next].forEach(function (el) {
          el.style.transition = 'transform ' + time + 'ms cubic-bezier(.22,.7,.25,1)';
        });
        fig.getBoundingClientRect();
        moveSlide(-dir * slide.w);
        slide.timer = setTimeout(function () {
          if (dir) show(idx + dir, true);
          else endSlide();
        }, time + 20);
      }

      function endSlide() {
        if (!slide) return;
        clearTimeout(slide.timer);
        fig.style.transition = fig.style.transform = '';
        stage.classList.remove('sliding');
        slide = null;
        dropNeighbours();
        if (isTouch) prepare();
        if (queued) {
          var dir = queued;
          queued = 0;
          startSlide();
          settle(dir, 1.6);
        }
      }

      // swiped = true when a swipe has already moved the new photo into place, so there is no crossfade
      function show(i, swiped) {
        if (!swiped) { queued = 0; endSlide(); dropNeighbours(); }
        var n = list.length;
        idx = (i + n) % n;
        var t = ++token;
        dlg.classList.add('loading');
        dlg.classList.remove('error');
        count.textContent = (idx + 1) + ' / ' + n;

        var cur = list[idx];
        clearEmbed();
        var im = new Image();
        function reveal() {
          if (t !== token) return;
          clearGhosts();
          if (!swiped) fadeOutOld();
          play.style.animation = swiped ? 'none' : '';
          img.style.transition = 'none';
          img.classList.remove('ready');
          img.src = im.src;
          setZoom(cur.zoom || 1);
          img.getBoundingClientRect();
          if (!swiped) img.style.transition = '';
          requestAnimationFrame(tuck);
          if (cur.href) {
            playText.textContent = cur.label;
            play.hidden = !!embed;
            img.alt = name + ' - video';
          } else {
            play.hidden = true;
            img.alt = name + ' - photo ' + (idx + 1) + ' of ' + n;
          }
          dlg.classList.remove('loading');
          img.classList.add('ready');
          if (!swiped && isTouch) prepare();
          if (swiped) {
            // swap the sliding copy for the real photo once the real one can be drawn
            var done = function () {
              if (t !== token) return;
              endSlide();
              img.getBoundingClientRect();
              img.style.transition = '';
              tuck();
            };
            if (img.decode) img.decode().then(done, done);
            else done();
          }
        }
        // wait until the new photo is fully decoded, so the fade never starts on a blank picture
        im.onload = function () {
          if (im.decode) im.decode().then(reveal, reveal);
          else reveal();
        };
        im.onerror = function () {
          if (t !== token) return;
          queued = 0;
          endSlide();
          dlg.classList.remove('loading');
          dlg.classList.add('error');
          img.classList.remove('ready');
          clearGhosts();
          play.hidden = true;
        };
        im.src = cur.src;

        if (n > 1) {
          [idx + 1, idx - 1].forEach(function (j) {
            new Image().src = list[(j + n) % n].src;
          });
        }
      }

      function step(d) { if (list.length > 1) show(idx + d); }

      // sold items: turn the card into plain, non-clickable content
      Array.prototype.forEach.call(document.querySelectorAll('.gear.sold .gear-link'), function (el) {
        el.removeAttribute('href');
        el.setAttribute('tabindex', '-1');
        el.setAttribute('aria-disabled', 'true');
        if (el.tagName === 'BUTTON') el.disabled = true;
      });

      document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('.gear-link');
        if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var card = a.closest('.gear');
        if (card.classList.contains('sold')) { e.preventDefault(); return; } // sold items don't open
        var urls = (a.getAttribute('data-gallery') || '').split(/\s+/).filter(Boolean);
        list = urls.map(function (u) { return { src: u }; });
        // items with a video get one extra slide per video at the end: the main photo with a play button
        if (urls.length) {
          var vids = card.querySelectorAll('.gear-detail .d-video a');
          Array.prototype.forEach.call(vids, function (v, i) {
            list.push({
              src: urls[0],
              href: v.getAttribute('href'),
              zoom: VIDEO_ZOOM[Math.min(i, VIDEO_ZOOM.length - 1)],
              label: vids.length > 1 ? 'WATCH VIDEO ' + (i + 1) : 'WATCH VIDEO'
            });
          });
        }
        play.hidden = true;
        clearEmbed();
        e.preventDefault();
        name = card.querySelector('.gear-name').textContent.trim();
        title.textContent = name;
        fill(card);
        dlg.classList.toggle('single', list.length < 2);
        dlg.classList.toggle('nophoto', !list.length);
        document.documentElement.classList.add('lb-open');
        pop.hidden = true;
        setBehindInert(false);
        if (window.gearLenis && window.gearLenis.stop) window.gearLenis.stop();
        dropNeighbours();
        dlg.showModal();
        fit();
        if (list.length) show(0);
      });

      dlg.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
      dlg.querySelector('.lb-next').addEventListener('click', function () { step(1); });
      dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });

      // click on the dark area (not the photo or buttons) closes
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target === stage || e.target.classList.contains('lb-fig')) dlg.close();
      });

      dlg.addEventListener('keydown', function (e) {
        if (!pop.hidden) {
          // while the Key popup is open, Esc closes only the popup and the arrow keys do nothing
          if (e.key === 'Escape') { e.preventDefault(); closeKey(); }
          return;
        }
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        else if (e.key === 'Home') { e.preventDefault(); if (list.length) show(0); }
        else if (e.key === 'End') { e.preventDefault(); if (list.length) show(list.length - 1); }
      });

      // ---- touch screens: pinch or double-tap to zoom, drag to look around, swipe to change photo ----
      var PINCH_MAX = 4; // furthest a pinch can zoom: 4 = 400% (double-tap uses MAG, above)
      var touch = null, lastTap = null;

      function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
      function canZoom() {
        return img.classList.contains('ready') && list[idx] && !list[idx].href;
      }
      // the middle of two fingers, as a position inside the photo's frame, and their distance apart
      function pinchPoint(t) {
        var f = fig.getBoundingClientRect();
        return {
          x: ((t[0].clientX + t[1].clientX) / 2 - f.left - img.offsetLeft) / img.offsetWidth,
          y: ((t[0].clientY + t[1].clientY) / 2 - f.top - img.offsetTop) / img.offsetHeight,
          d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
        };
      }
      function markZoom() {
        zoomed = scale > 1;
        img.classList.toggle('zoomed', zoomed);
      }

      stage.addEventListener('touchstart', function (e) {
        var p = e.touches[0];
        if (e.touches.length === 1) {
          touch = {
            x: p.clientX, y: p.clientY, lastX: p.clientX, lastY: p.clientY,
            time: Date.now(), moved: false, multi: false, pinch: null, onPhoto: e.target === img
          };
          return;
        }
        if (!touch) return;
        touch.multi = true;
        if (slide && !slide.settling) endSlide(); // a second finger means pinch, not swipe
        if (!canZoom()) return;
        cancelAnimationFrame(frame);
        var m = pinchPoint(e.touches);
        // remember which spot on the photo is between the fingers, so it stays there
        touch.pinch = {
          d: m.d || 1, scale: scale,
          u: atX * (1 - 1 / scale) + m.x / scale,
          v: atY * (1 - 1 / scale) + m.y / scale
        };
      }, { passive: true });

      stage.addEventListener('touchmove', function (e) {
        if (!touch) return;
        e.preventDefault();
        if (e.touches.length > 1) {
          if (!touch.pinch) return;
          var m = pinchPoint(e.touches);
          scale = clamp(touch.pinch.scale * m.d / touch.pinch.d, 1, PINCH_MAX);
          if (scale > 1) {
            atX = clamp((touch.pinch.u - m.x / scale) / (1 - 1 / scale), 0, 1);
            atY = clamp((touch.pinch.v - m.y / scale) / (1 - 1 / scale), 0, 1);
          }
          drawMagnifier();
          markZoom();
          return;
        }
        var p = e.touches[0];
        if (Math.hypot(p.clientX - touch.x, p.clientY - touch.y) > 10) touch.moved = true;
        if (scale > 1 && canZoom()) { // drag: the photo follows the finger
          atX = clamp(atX - (p.clientX - touch.lastX) / ((scale - 1) * img.offsetWidth), 0, 1);
          atY = clamp(atY - (p.clientY - touch.lastY) / ((scale - 1) * img.offsetHeight), 0, 1);
          drawMagnifier();
        }
        if (scale === 1 && !touch.multi && list.length > 1) {
          var sx = p.clientX - touch.x, sy = p.clientY - touch.y;
          if (!touch.axis && Math.hypot(sx, sy) > 6) {
            touch.axis = Math.abs(sx) > Math.abs(sy) ? 'x' : 'y';
            touch.from = p.clientX; // start moving from here, so the photo doesn't jump
          }
          if (touch.axis === 'x') {
            if (!slide) startSlide();
            if (!slide.settling) moveSlide(p.clientX - touch.from);
            // remember recent positions, to measure how fast the finger is moving
            touch.trail = (touch.trail || []).filter(function (q) { return e.timeStamp - q.time < 100; });
            touch.trail.push({ x: p.clientX, time: e.timeStamp });
          }
        }
        touch.lastX = p.clientX;
        touch.lastY = p.clientY;
      }, { passive: false });

      function touchDone(e) {
        if (!touch) return;
        if (e.touches.length) { // one finger of a pinch lifted: carry on dragging with the other
          touch.lastX = e.touches[0].clientX;
          touch.lastY = e.touches[0].clientY;
          return;
        }
        var t = touch;
        touch = null;
        if (scale > 1 && scale < 1.05) { scale = 1; drawMagnifier(); markZoom(); }
        if (t.multi || e.type === 'touchcancel') {
          lastTap = null;
          if (slide && !slide.settling) settle(0);
          return;
        }

        var end = e.changedTouches[0];
        var dx = end.clientX - t.x, dy = end.clientY - t.y;
        if (!t.moved && t.onPhoto && Date.now() - t.time < 300) {
          if (lastTap && Date.now() - lastTap.time < 320 &&
            Math.hypot(end.clientX - lastTap.x, end.clientY - lastTap.y) < 40) {
            lastTap = null;
            e.preventDefault();
            if (!canZoom()) return;
            if (scale === 1) aim(end);
            var zoomIn = scale === 1;
            zoomed = zoomIn;
            img.classList.toggle('zoomed', zoomIn);
            zoomTo(zoomIn ? MAG : 1);
          } else {
            lastTap = { time: Date.now(), x: end.clientX, y: end.clientY };
          }
          return;
        }
        lastTap = null;
        if (slide && t.axis === 'x') {
          // change photo if dragged far enough, or flicked quickly
          var speed = 0, q = (t.trail || []).filter(function (r) { return e.timeStamp - r.time < 100; });
          if (q.length > 1) speed = (q[q.length - 1].x - q[0].x) / Math.max(1, q[q.length - 1].time - q[0].time);
          var far = Math.abs(dx) > slide.w * 0.18 && speed * dx >= 0;
          var flick = Math.abs(dx) > 20 && Math.abs(speed) > 0.25 && speed * dx > 0;
          var dir = far || flick ? (dx < 0 ? 1 : -1) : 0;
          if (slide.settling) queued = dir;
          else settle(dir, speed);
          return;
        }
        if (scale === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      }
      stage.addEventListener('touchend', touchDone);
      stage.addEventListener('touchcancel', touchDone);

      dlg.addEventListener('cancel', function (e) {
        if (!pop.hidden) { e.preventDefault(); closeKey(); }
      });

      dlg.addEventListener('close', function () {
        pop.hidden = true;
        setBehindInert(false);
        clearEmbed();
        queued = 0;
        isTouch = false; endSlide(); dropNeighbours();
        isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
        token++;
        img.removeAttribute('src');
        img.classList.remove('ready');
        setZoom(1);
        clearGhosts();
        document.documentElement.classList.remove('lb-open');
        if (window.gearLenis && window.gearLenis.start) window.gearLenis.start();
      });
    })();
  
// open the item straight away
(function () {
  var link = document.querySelector('.gear .gear-link');
  var dlg = document.getElementById('lightbox');
  document.title = link.querySelector('.gear-name').textContent.trim();
  function open() { link.click(); dlg.focus(); }
  dlg.addEventListener('close', open); // some browsers close on a second Esc press
  open();
})();
