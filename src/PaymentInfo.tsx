import Screen from './Screen'
import { bg } from './Introduction'

const A = '/assets'
const W = 1728
const semi = "absolute font-['Cascadia_Mono:SemiBold'] font-semibold text-white whitespace-nowrap"
const regular = "absolute font-['Cascadia_Mono:Regular'] text-white whitespace-nowrap"
const courier = { fontFamily: "'Courier New', Courier, monospace" }

export default function PaymentInfo() {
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
              <a href={href} className={`${semi} top-[126px] text-[40px] leading-[46px] cursor-pointer hover:text-[#BCE878]`} style={{ right: W - right }}>{text}</a>
            ) : (
              <span className={`${semi} top-[126px] text-[40px] leading-[46px] hover:text-[#BCE878]`} style={{ right: W - right }}>{text}</span>
            )}
            <div className="absolute top-[126px] h-[46px] w-px bg-white" style={{ left: right + 9 }} />
          </div>
        ))}

        <p className={`slide-down ${regular} left-0 w-full top-[272px] text-center text-[128px] leading-[149px]`}>Pay Me Through</p>
        <div className="absolute left-[109px] top-[446px] w-[8px] h-[599px] bg-white" />

        <p className={`slide-in ${regular} left-[141px] top-[466px] text-[58px] leading-[67px]`}>Current Payment Methods:</p>

        {/* PayPal area slides up as one group */}
        <div className="slide-up absolute inset-0 pointer-events-none">
          <img alt="PayPal" src={`${A}/payment/paypal.png`} className="absolute left-[168px] top-[559px] w-[122px] h-[122px] object-contain" />
          <p className={`${regular} left-[308px] top-[559px] text-[36px] leading-[42px]`}>
            More info after<br />we agree to the<br />commissions.
          </p>
        </div>

        <p className="absolute right-0 top-[1094px] w-[327px] text-right text-[20px] text-[#ffffff75]" style={courier}>Made with Figma</p>
    </Screen>
  )
}
