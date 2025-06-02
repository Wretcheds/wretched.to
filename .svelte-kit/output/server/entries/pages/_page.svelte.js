import "clsx";
import { d as attr_style, f as stringify, p as push, h as attr_class, e as escape_html, i as bind_props, c as pop, j as copy_payload, k as assign_payload } from "../../chunks/index2.js";
function Backdrop($$payload, $$props) {
  let { children } = $$props;
  let blur = "10px";
  $$payload.out += `<div class="fixed top-0 left-0 h-full w-full bg-[url('/background.png')] bg-cover bg-center"></div> <div class="fixed top-0 left-0 h-full w-full cursor-[url('/cursor.png')_16_16,_auto] animate-[appear_1s_forwards_1]"${attr_style(`backdrop-filter: blur(${stringify(blur)}); -webkit-backdrop-filter: blur(${stringify(blur)});`)}>`;
  children?.($$payload);
  $$payload.out += `<!----></div>`;
}
function DarkReaderWarning($$payload) {
  $$payload.out += `<div class="p-4 rounded-md border-white border-2 bg-[#222] text-white w-96 hidden top-20 left-1/2 -translate-x-1/2 svelte-blgbmw"><span class="w-full m-auto text-center block">my website is meant to be viewed without darkreader, there is nothing which will strain your eyes, please disable it &lt;3</span></div>`;
}
function Welcome($$payload, $$props) {
  let { children } = $$props;
  $$payload.out += `<div class="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-[100px] absolute shadow-[inset_0_0_50px_#fff] border border-white">`;
  children?.($$payload);
  $$payload.out += `<!----></div>`;
}
function WelcomeHome($$payload, $$props) {
  push();
  let { canContinue = false } = $$props;
  let currentText = "";
  const firstText = Array.from("welcome home...");
  firstText.map((_, idx) => firstText.slice(0, idx + 1).join("")).concat([
    firstText.join(""),
    // step 1
    firstText.join(""),
    firstText.join("")
  ]).concat(firstText.map((_, idx) => firstText.slice(idx - firstText.length, firstText.length - idx).join(""))).filter((v) => v !== "");
  $$payload.out += `<span${attr_class(`absolute left-1/2 top-[90%] -translate-x-1/2 -translate-y-1/2 text-white font-['Courier_New'] text-nowrap ${stringify("")}`, "svelte-1693da7")}>${escape_html(currentText)}</span>`;
  bind_props($$props, { canContinue });
  pop();
}
function _page($$payload, $$props) {
  push();
  let canContinue = false;
  let $$settled = true;
  let $$inner_payload;
  function $$render_inner($$payload2) {
    $$payload2.out += `<audio src="spacecoast.ogg"></audio> `;
    Backdrop($$payload2, {
      children: ($$payload3) => {
        DarkReaderWarning($$payload3);
        $$payload3.out += `<!----> `;
        {
          $$payload3.out += "<!--[-->";
          Welcome($$payload3, {
            children: ($$payload4) => {
              $$payload4.out += `<span class="text-7xl text-white font-sans h-24 leading-snug">wretched</span> `;
              WelcomeHome($$payload4, {
                get canContinue() {
                  return canContinue;
                },
                set canContinue($$value) {
                  canContinue = $$value;
                  $$settled = false;
                }
              });
              $$payload4.out += `<!---->`;
            }
          });
        }
        $$payload3.out += `<!--]-->`;
      }
    });
    $$payload2.out += `<!---->`;
  }
  do {
    $$settled = true;
    $$inner_payload = copy_payload($$payload);
    $$render_inner($$inner_payload);
  } while (!$$settled);
  assign_payload($$payload, $$inner_payload);
  pop();
}
export {
  _page as default
};
