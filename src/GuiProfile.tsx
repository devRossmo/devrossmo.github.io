import Screen from './Screen'
import { bg } from './Introduction'

const A = '/assets'
const W = 1728
const semi = "absolute font-['Cascadia_Mono:SemiBold'] font-semibold text-white whitespace-nowrap"
const courier = { fontFamily: "'Courier New', Courier, monospace" }

export default function GuiProfile() {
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
              <a href={href} className={`${semi} top-[126px] text-[40px] leading-[46px] cursor-pointer hover:text-[#BCE878] ${text === 'GUI Profi' ? 'text-[#BCE878]!' : ''}`} style={{ right: W - right }}>{text}</a>
            ) : (
              <span className={`${semi} top-[126px] text-[40px] leading-[46px] hover:text-[#BCE878]`} style={{ right: W - right }}>{text}</span>
            )}
            <div className="absolute top-[126px] h-[46px] w-px bg-white" style={{ left: right + 9 }} />
          </div>
        ))}

        {/* "Still in the works" stamp */}
        <div className="slide-up absolute left-[158px] top-[342px] w-[1386px] h-[566px] flex items-center justify-center">
          <div className="flex-none -rotate-[7.94deg] border-8 border-solid border-white w-[1346px] h-[383px]" />
        </div>
        <div className="absolute left-[229px] top-[406px] w-[1271px] h-[438px] flex items-center justify-center">
          <div className="flex-none -rotate-[6.02deg]">
            <p
              className="w-[1245px] h-[309px] text-center text-[128px] leading-[normal] text-transparent"
              style={{ fontFamily: "'Hanalei Fill', cursive", WebkitTextStroke: '10px white' }}
            >
              GUI Profile is currently WIP
            </p>
          </div>
        </div>

        <p className="absolute right-0 top-[1094px] w-[327px] text-right text-[20px] text-[#ffffff75]" style={courier}>Made with Figma</p>
    </Screen>
  )
}
