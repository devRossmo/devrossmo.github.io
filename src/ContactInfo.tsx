import { useEffect, useState } from 'react'
import Screen from './Screen'
import { bg } from './Introduction'

const A = '/assets'
const W = 1728
const semi = "absolute font-['Cascadia_Mono:SemiBold'] font-semibold text-white whitespace-nowrap"
const regular = "absolute font-['Cascadia_Mono:Regular'] text-white whitespace-nowrap"
const courier = { fontFamily: "'Courier New', Courier, monospace" }
const DISCORD = 'https://api.lanyard.rest/v1/users/1363837035579703429'

// Asks Lanyard for the Discord status now, then every 30 seconds.
function useStatus() {
  const [status, setStatus] = useState('offline')

  useEffect(() => {
    const check = () =>
      fetch(DISCORD)
        .then((r) => r.json())
        .then((j) => setStatus(j.data.discord_status)) // online, idle, dnd or offline
        .catch(() => setStatus('offline'))
    check()
    const timer = setInterval(check, 30000)
    return () => clearInterval(timer)
  }, [])

  return status
}

export default function ContactInfo() {
  const status = useStatus()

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

        <p className={`slide-down ${regular} left-0 w-full top-[272px] text-center text-[128px] leading-[149px]`}>Contact Me</p>
        <div className="absolute left-[109px] top-[446px] w-[8px] h-[599px] bg-white" />

        <p className={`slide-in ${regular} left-[141px] top-[466px] text-[58px] leading-[67px]`}>Accessible Socials:</p>
        {/* Discord area slides up as one group */}
        <div className="slide-up absolute inset-0 pointer-events-none">
        <img alt="Discord" src={`${A}/contact/discord.png`} className="absolute left-[168px] top-[559px] w-[122px] h-[122px]" />
        <p className={`${regular} left-[308px] top-[578px] text-[36px] leading-[42px]`}>@rossmo_not_online</p>
        <p className={`${regular} left-[308px] top-[636px] text-[36px] leading-[42px]`}>Online Presence:</p>

        {/* One icon, chosen by your status, where the green one is in Figma */}
        <img
          alt={status}
          title={status}
          src={`${A}/contact/${status}.png`}
          className="absolute left-[654px] top-[636px] w-[45px] h-[45px] object-contain"
        />
        </div>

        <p className="absolute right-0 top-[1094px] w-[327px] text-right text-[20px] text-[#ffffff75]" style={courier}>Made with Figma</p>
    </Screen>
  )
}
