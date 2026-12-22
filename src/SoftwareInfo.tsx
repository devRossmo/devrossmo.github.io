import Screen from './Screen'
import { bg } from './Introduction'

const A = '/assets'
const W = 1728
const semi = "absolute font-['Cascadia_Mono:SemiBold'] font-semibold text-white whitespace-nowrap"
const regular = "absolute font-['Cascadia_Mono:Regular'] text-white whitespace-nowrap"
const courier = { fontFamily: "'Courier New', Courier, monospace" }

// One row per software: logo on the left, short description on the right.
// w and h make a logo bigger than the normal 92px square (GIMP's icon is wider); it stays centred on the same line as the others.
const softwares = [
  { file: 'figma.png', name: 'Figma', text: 'Used for designing the portfolio and as my primary GUI creator' },
  { file: 'claude.png', name: 'Claude', text: 'Used to turn the final portfolio design into a website and to teach me the concepts' },
  { file: 'github.png', name: 'GitHub', text: 'Website hosted for free through GitHub Pages - recommended!' },
  { file: 'blender.png', name: 'Blender', text: 'Primary software for 3D design' },
  { file: 'ambientcg.png', name: 'AmbientCG', text: 'Open source provider of PBR materials for Blender' },
  { file: 'gimp.png', name: 'GIMP', w: 130, h: 113, text: 'Software for art: GUI design in Figma and custom texturing in Blender' },
]

const LOGO = 92 // logo size in px
const TOP = 388 // y of the first row
const STEP = 113 // space from one row to the next

export default function SoftwareInfo() {
  return (
    <Screen background={bg}>
        {/* Header */}
        <img alt="" src={`${A}/14333e5e0e70fcec.svg`} className="absolute left-[158px] top-[171px] w-[1412px] max-w-none" />
        <div className={`${semi} absolute left-[177px] top-[38px] w-[404px] h-[118px] text-white`}>
          <p className="text-[64px]">devRossmo</p>
          <p className="text-[40px]">Game Designer</p>
        </div>
        <img alt="" src={`${A}/3d82b9766474facb.svg`} className="absolute left-[144px] top-[147px] w-[453px] h-[14px] max-w-none -rotate-[1.34deg]" />

        {/* Menu bar */}
        {[
          { text: 'Menu', right: 865, href: '#' },
          { text: '3D Profi', right: 1097, href: '#3d-profile' },
          { text: 'GUI Profi', right: 1329, href: '#gui-profile' },
          { text: 'Softwares', right: 1561, href: '#software-info' },
        ].map(({ text, right, href }) => (
          <div key={text} className="menu-fade">
            <a href={href} className={`${semi} top-[126px] text-[40px] leading-[46px] cursor-pointer hover:text-[#BCE878] ${text === 'Softwares' ? 'text-[#BCE878]!' : ''}`} style={{ right: W - right }}>{text}</a>
            <div className="absolute top-[126px] h-[46px] w-px bg-white" style={{ left: right + 9 }} />
          </div>
        ))}

        <p className={`slide-down ${regular} left-0 w-full top-[208px] text-center text-[128px] leading-[149px]`}>Softwares I Use</p>
        <div className="absolute left-[109px] top-[341px] w-[8px] h-[704px] bg-white" />

        {/* The software list slides up as one group */}
        <div className="slide-up absolute inset-0 pointer-events-none">
          {softwares.map(({ file, name, text, w = LOGO, h = LOGO }, i) => (
            <div key={name}>
              <img
                alt={name}
                src={`${A}/softwares/${file}`}
                className="absolute object-contain"
                style={{ left: 145 + (LOGO - w) / 2, top: TOP + i * STEP + (LOGO - h) / 2, width: w, height: h }}
              />
              <p
                className="absolute left-[265px] w-[1295px] flex items-center font-['Cascadia_Mono:Regular'] text-white text-[28px] leading-[33px]"
                style={{ top: TOP + i * STEP, height: LOGO }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>

        <p className="absolute right-0 top-[1094px] w-[327px] text-right text-[20px] text-[#ffffff75]" style={courier}>Made with Figma</p>
    </Screen>
  )
}
