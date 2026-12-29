
function setFavicon(url) {
    let link = document.querySelector("link[rel~='icon']");

    if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
    }

    link.href = url;
}

function onLoad() {
    window.document.title = "Glang | Programming Language"; 
    setFavicon("/assets/images/glang.png");
}

(function (root) {
    if (!root.hljs) {
        throw new Error("Glang syntax highlighting requires highlight.js.");
    }
    
    window.document.addEventListener("DOMContentLoaded", onLoad);
    
    root.hljs.registerLanguage("glang", function (hljs) {
        return {
            aliases: ["g"],
            k: {
                keyword: "import struct union enum type const static if else switch case default yield return while do for in break continue defer as sizeof await",
                type: "void bool char uchar short ushort int uint long ulong float double auto size_t",
                literal: "true false nullptr"
            },
            c: [
                hljs.CLCM,
                hljs.CBCM,
                hljs.QSM,
                {
                    cN: "string",
                    b: "'\\\\?.",
                    e: "'",
                    i: "."
                },
                {
                    cN: "meta",
                    b: /\[\[/,
                    e: /\]\]/
                },
                {
                    cN: "number",
                    b: /\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:[0-9][0-9_]*(?:\.[0-9_]*)?|\.[0-9][0-9_]*)(?:[eE][+-]?[0-9][0-9_]*)?)(?:[uUlLfF]*)\b/
                },
                {
                    cN: "operator",
                    b: /=>|->|==|!=|<=|>=|&&|\|\||\+\+|--|<<|>>|[+\-*\/%=&|!<>^~?:]/
                }
            ]
        };
    });
})(typeof window !== "undefined" ? window : globalThis);
