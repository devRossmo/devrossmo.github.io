import Screen from './Screen'
import { bg } from './Introduction'

const A = '/assets'
const W = 1728
const semi = "absolute font-['Cascadia_Mono:SemiBold'] font-semibold text-white whitespace-nowrap"
const note = 'absolute w-[167px] h-[294px] pl-[6px] border-l border-white text-white text-[20px] font-bold leading-[1.13]'
const courier = { fontFamily: "'Courier New', Courier, monospace" }

function Sample({ left, top, src, img }: { left: number; top: number; src: string; img: string }) {
  return (
    <div className="absolute w-[274px] h-[294px] shadow-[-28px_-49px_73.3px_1px_#00000040]" style={{ left, top }}>
      <div className="absolute inset-0 overflow-hidden bg-[#3a3a3a]">
        <img alt="" src={`${A}/${src}`} className={`absolute max-w-none ${img}`} />
      </div>
      <div className="absolute inset-0 shadow-[inset_0px_4px_61px_13px_#0000001a]" />
    </div>
  )
}

export default function Portfolio() {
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
            {href ? (
              <a href={href} className={`${semi} top-[126px] text-[40px] leading-[46px] cursor-pointer hover:text-[#BCE878] ${text === '3D Profi' ? 'text-[#BCE878]!' : ''}`} style={{ right: W - right }}>{text}</a>
            ) : (
              <span className={`${semi} top-[126px] text-[40px] leading-[46px] hover:text-[#BCE878]`} style={{ right: W - right }}>{text}</span>
            )}
            <div className="absolute top-[126px] h-[46px] w-px bg-white" style={{ left: right + 9 }} />
          </div>
        ))}

        {/* Title and lines */}
        <p className={`slide-in ${semi} left-[177px] top-[227px] leading-[88px]`}>
          <span className="text-[74px]">3D</span>
          <span className="text-[64px]"> Modelling &amp; Advanced Texturing</span>
        </p>
        <div className="slide-in absolute left-[144px] top-[310px] w-[1426px] h-[5px] bg-white" />
        <div className="absolute left-[158px] top-[227px] w-[5px] h-[869px] bg-white" />

        {/* Work */}
        <div className="slide-up nice-scroll absolute left-0 top-[315px] w-full h-[750px] overflow-y-auto">
        <div className="relative -mt-[315px] h-[1600px]">
        <Sample left={177} top={331} src="39a769cb0f4a918e.png" img="inset-0 w-full h-full object-bottom" />
        <Sample left={505} top={331} src="entity-textured.png" img="inset-0 w-full h-full" />
        <img alt="" src={`${A}/evoIndicator.png`} className="absolute left-[451px] top-[457px] w-[58px] h-[42px] max-w-none" />
        <p className={`${note} left-[790px] top-[331px]`} style={{ fontFamily: "'Cascadia Mono:Regular'" }}>An entity I used for my game.</p>

        <Sample left={177} top={641} src="65e4376416a082b3.png" img="h-[88.26%] left-[-27.68%] top-[5.86%] w-[168.1%]" />
        <p className={`${note} left-[463px] top-[641px]`} style={{ fontFamily: "'Cascadia Mono:Regular'" }}>An interactive pal I used for my game (WIP).</p>

        {/* Flashlight: off -> on */}
        <Sample left={177} top={951} src="flashlight_square.png" img="inset-0 w-full h-full object-cover" />
        <Sample left={505} top={951} src="flashlight_glow_square.png" img="inset-0 w-full h-full object-cover" />
        <img alt="" src={`${A}/evoIndicator.png`} className="absolute left-[451px] top-[1077px] w-[58px] h-[42px] max-w-none" />

        {/* Door knob (no caption) */}
        <Sample left={177} top={1261} src="doorknob_rust.png" img="inset-0 w-full h-full object-cover" />
        </div>
        </div>
        <p className="absolute left-[167px] top-[1073px] text-[20px] text-white" style={courier}>Projects shown won’t be given in commissions.</p>
        <p className="absolute right-0 top-[1094px] w-[327px] text-right text-[20px] text-[#ffffff75]" style={courier}>Made with Figma</p>
    </Screen>
  )
}
