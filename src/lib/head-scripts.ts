// Tracking snippets carried over word for word from the old index.html.
// Each one skips /oauth/* paths, exactly as before.

export const hotjarScript = "if (!location.pathname.startsWith('/oauth/')) {\n        (function(h,o,t,j,a,r){\n            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};\n            h._hjSettings={hjid:6393139,hjsv:6};\n            a=o.getElementsByTagName('head')[0];\n            r=o.createElement('script');r.async=1;\n            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;\n            a.appendChild(r);\n        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');\n    }";

export const crispScript = "if (!location.pathname.startsWith('/oauth/')) {\n        window.$crisp=[];\n        window.CRISP_WEBSITE_ID=\"a97993d6-d29f-42ad-92fc-ec625c66e31f\";\n        (function(){\n            d=document;\n            s=d.createElement(\"script\");\n            s.src=\"https://client.crisp.chat/l.js\";\n            s.async=1;\n            d.getElementsByTagName(\"head\")[0].appendChild(s);\n        })();\n    }";

export const umamiScript = "if (!location.pathname.startsWith('/oauth/')) {\n        var umamiS = document.createElement('script');\n        umamiS.defer = true;\n        umamiS.src = 'https://cloud.umami.is/script.js';\n        umamiS.setAttribute('data-website-id', '096dbc31-4dc5-4aae-ba46-dba3d4bfbb7f');\n        document.head.appendChild(umamiS);\n    }";

export const googleTagScript = "if (!location.pathname.startsWith('/oauth/')) {\n      var gtagS = document.createElement('script');\n      gtagS.async = true;\n      gtagS.src = 'https://www.googletagmanager.com/gtag/js?id=G-RN23XS81KR';\n      document.head.appendChild(gtagS);\n      window.dataLayer = window.dataLayer || [];\n      function gtag(){dataLayer.push(arguments);}\n      gtag('js', new Date());\n      gtag('config', 'G-RN23XS81KR');\n    }";

