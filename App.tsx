import { useEffect, useState } from 'react'

const A = '/assets'
const W = 1728
const H = 1117
const semi = "font-['Cascadia_Mono:SemiBold'] font-semibold"

export const bg = `linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(102,102,102,0.2) 100%), linear-gradient(90deg, rgba(7,40,0,0.2), rgba(7,40,0,0.2)), url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1728 1117' preserveAspectRatio='none'><g transform='matrix(1.8437 55.82 -86.353 2.8522 864 558.5)'><foreignObject x='-199.6' y='-199.6' width='399.2' height='399.2'><div xmlns='http://www.w3.org/1999/xhtml' style='background-image: conic-gradient(from 90deg, rgb(0,0,0) -86.758%, rgb(6,6,6) -80.512%, rgb(13,13,13) -74.265%, rgb(26,26,26) -61.772%, rgb(51,51,51) -36.787%, rgb(77,77,77) -11.801%, rgb(102,102,102) 13.184%, rgb(77,77,77) 13.199%, rgb(51,51,51) 13.213%, rgb(26,26,26) 13.228%, rgb(13,13,13) 13.235%, rgb(6,6,6) 13.238%, rgb(0,0,0) 13.242%, rgb(6,6,6) 19.488%, rgb(13,13,13) 25.735%, rgb(26,26,26) 38.228%, rgb(51,51,51) 63.213%, rgb(77,77,77) 88.199%, rgb(102,102,102) 113.18%); opacity:0.2; height:100%; width:100%;'></div></foreignObject></g></svg>"), linear-gradient(90deg, rgb(20,20,20), rgb(20,20,20))`

function NavButton({ left, label }: { left: number; label: string }) {
  return (
    <button className="absolute h-[118px] w-[283px] cursor-pointer" style={{ left, top: 36 }}>
      <img alt="" src={`${A}/771a6f74060bfbfd.svg`} className="absolute left-0 top-0 h-[123px] w-[283px] max-w-none" />
      <span className="absolute left-[calc(50%-110.5px)] top-[calc(50%-35px)] text-[18px] text-[#bce878] font-['Cascadia_Mono:SemiBold'] font-semibold">{'>>>'}</span>
      <span className="absolute h-px w-[180px] bg-[#bce878] left-[calc(50%+21.5px-90px)] top-[calc(50%-24.5px)]" />
      <span className="absolute left-[calc(50%-110.5px)] top-[calc(50%-3px)] w-[220px] text-center text-[25px] leading-[30px] tracking-[-0.5px] text-[#f0f6e9] font-['Cascadia_Mono:Regular']" style={{ fontWeight: 325 }}>{label}</span>
    </button>
  )
}

function Pill({ top, text, textTop }: { top: number; text: string; textTop: number }) {
  return (
    <>
      <div className="absolute left-[36px] w-[508px] h-[116px] flex items-center justify-center" style={{ top }}>
        <div className="flex-none h-[82.6px] w-[503.9px] rounded-[150px] bg-[#d9d9d9] -rotate-[3.78deg]" />
      </div>
      <div className={`absolute left-[36px] w-[508px] h-[116px] flex items-center justify-center`} style={{ top }}>
        <p className={`${semi} flex-none -rotate-[3.78deg] text-[48px] text-black text-center w-[464px]`}>{text}</p>
      </div>
    </>
  )
}

export default function App() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const f = () => setScale(window.innerWidth / W)
    f()
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])

  return (
    <div style={{ width: '100%', height: H * scale, overflow: 'hidden' }}>
      <div className="relative overflow-hidden leading-[1.13]" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', backgroundImage: bg }}>
        <div className="dotted absolute left-0 top-0 blur-[2px]" style={{ width: W, height: H }} />

        <div className="absolute left-1/2 -translate-x-1/2 top-[172px] w-[1412px] h-0">
          <img alt="" src={`${A}/14333e5e0e70fcec.svg`} className="absolute max-w-none w-full" style={{ top: -1 }} />
        </div>

        <NavButton left={1287} label="Payment Methods" />
        <NavButton left={948} label="Contact Me" />

        {/* Heading */}
        <div className="absolute flex items-center justify-center left-[71px] top-[212px] w-[1004.9px] h-[553.1px]">
          <p className={`${semi} flex-none -rotate-[5.1deg] w-[967px] h-[469px] text-white leading-[0]`}>
            <span className="text-[128px] leading-[1.13]">I’m a </span>
            <span className="text-[138px] leading-[1.13]">3D</span>
            <span className="text-[128px] leading-[1.13]"> modeler and </span>
            <span className="text-[138px] leading-[1.13]">GUI</span>
            <span className="text-[128px] leading-[1.13]"> designer</span>
          </p>
        </div>
        <div className="absolute flex items-center justify-center left-[34px] top-[300px] w-[46.3px] h-[518.9px]">
          <div className="flex-none rotate-[84.9deg] relative h-0 w-[520.9px]">
            <img alt="" src={`${A}/695e4ff88470da3e.svg`} className="absolute max-w-none w-full h-full" style={{ top: -11, height: 11 }} />
          </div>
        </div>

        {/* Logo */}
        <div className={`${semi} absolute left-[177px] top-[38px] w-[404px] h-[118px] text-white`}>
          <p className="text-[64px]">devRossmo</p>
          <p className="text-[40px]">Game Designer</p>
        </div>
        <div className="absolute flex items-center justify-center left-[144px] top-[141.9px] w-[453px] h-[24.6px]">
          <div className="flex-none -rotate-[1.34deg] w-[452.8px] h-[14.1px]">
            <img alt="" src={`${A}/3d82b9766474facb.svg`} className="w-full h-full max-w-none" />
          </div>
        </div>

        {/* CTA */}
        <div className="absolute flex items-center justify-center left-[792px] top-[718px] w-[762.9px] h-[308.4px]">
          <a href="#portfolio" className="flex-none block relative cursor-pointer overflow-hidden rotate-[3.58deg] w-[747.9px] h-[262.2px]">
            <div className="absolute left-0 top-0 w-[749.2px] h-[261.8px] rounded-[150px] bg-[#d9d9d9]" />
            <p className={`${semi} absolute left-[373.8px] -translate-x-1/2 top-[14px] w-[590px] h-[194px] text-[96px] text-center text-black`}>Check Portfolio</p>
            <div className="absolute flex items-center justify-center left-[585.9px] top-[60.2px] w-[68.8px] h-[37.4px]">
              <div className="flex-none -rotate-[28.51deg] relative h-0 w-[78.3px]">
                <img alt="" src={`${A}/f066d111ae4d0f9b.svg`} className="absolute max-w-none" style={{ left: '-33.18%', right: '-5.75%', top: -33.14, width: '138.9%', height: 66.3 }} />
              </div>
            </div>
          </a>
        </div>
        <img alt="" src={`${A}/ffac027b70748ad9.svg`} className="absolute max-w-none pointer-events-none" style={{ left: 561.7, top: 761.4, width: 615.7, height: 326.1 }} />

        {/* Samples */}
        <div className="absolute flex items-center justify-center left-[1072.2px] top-[228.9px] w-[356.8px] h-[379.5px]">
          <div className="flex-none -rotate-[3.13deg] relative w-[337.6px] h-[361.6px] bg-[#383838] overflow-hidden">
            <img alt="" src={`${A}/65e4376416a082b3.png`} className="absolute max-w-none" style={{ height: '84.44%', left: '-22.84%', top: '6.46%', width: '160.83%' }} />
            <div className="absolute inset-0 shadow-[inset_0px_4px_108.3px_20px_#0000001a]" />
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[1318px] top-[362px] w-[396.6px] h-[416px]">
          <div className="flex-none rotate-[10.27deg] relative w-[337.6px] h-[361.6px] bg-[#d9d9d9] shadow-[-28px_-49px_73.3px_1px_#00000040]">
            <img alt="" src={`${A}/39a769cb0f4a918e.png`} className="absolute inset-0 w-full h-full max-w-none object-bottom" />
            <div className="absolute inset-0 shadow-[inset_0px_4px_61px_13px_#0000001a]" />
          </div>
        </div>

        <Pill top={848.4} text="Leave a review!" textTop={0} />
        <Pill top={952} text="Rate us!" textTop={0} />

        <p className="absolute right-0 top-[1094px] text-[20px] text-right text-[#ffffff75] w-[327px]" style={{ fontFamily: "'Courier New', Courier, monospace" }}>Made with Figma</p>
      </div>
    </div>
  )
}
