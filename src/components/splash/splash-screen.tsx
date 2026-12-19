"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import styles from "./splash.module.css"

export function SplashScreen() {
  const router = useRouter()
  useEffect(() => {
    let active = true
    let destination = "/login"
    async function checkSession() {
      try {
        const { data, error } = await createClient().auth.getUser()
        if (active && !error && data.user) destination = "/dashboard"
      } catch {
        // Falha ao consultar a sessão mantém o destino público.
      }
    }
    void checkSession()
    const timer = window.setTimeout(() => {
      active = false
      router.replace(destination)
    }, 1500)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [router])

  return (
    <main className={styles.screen}>
      <svg className={styles.mark} xmlns="http://www.w3.org/2000/svg" width="436" height="120" viewBox="0 0 436 120" role="img" aria-label="VesteView">
      <defs>
      <linearGradient id="violet" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop stopColor="#A78BFA"/>
      <stop offset="1" stopColor="#7C3AED"/>
      </linearGradient>
      </defs>
      <g transform="translate(8 8) scale(.68)">
      <path className={styles.trace} pathLength="1" d="M79 36 C79 5 126 5 126 36 C126 54 100 54 100 72 L178 120 Q191 136 170 136 H30 Q9 136 22 120 L100 72" fill="none" stroke="url(#violet)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      <g className={styles.nodes}>
      <path d="M65 111 H135" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="65" cy="111" r="6" fill="#A78BFA"/>
      <circle cx="135" cy="111" r="6" fill="#A78BFA"/>
      </g>
      </g>
      <g className={styles.name}>
      <path fill="currentColor" transform="translate(151 79) scale(0.0263671875 -0.0263671875)" d="M571 0 49 1490H388L626 771Q669 635 713.0 471.5Q757 308 806 114H740Q788 310 830.0 472.5Q872 635 913 771L1143 1490H1480L970 0Z"/>
      <path fill="currentColor" transform="translate(187.4154296875 79) scale(0.0263671875 -0.0263671875)" d="M633 -22Q462 -22 338.0 48.0Q214 118 147.5 247.0Q81 376 81 553Q81 726 147.0 856.0Q213 986 334.0 1059.0Q455 1132 618 1132Q728 1132 823.0 1097.0Q918 1062 990.0 991.5Q1062 921 1102.5 815.0Q1143 709 1143 565V481H204V669H996L856 619Q856 706 829.5 770.5Q803 835 750.5 870.5Q698 906 621 906Q543 906 488.5 870.0Q434 834 406.0 772.5Q378 711 378 632V499Q378 402 410.5 336.0Q443 270 501.5 237.0Q560 204 638 204Q691 204 734.0 219.0Q777 234 807.5 263.5Q838 293 854 336L1126 285Q1099 193 1032.0 123.5Q965 54 864.5 16.0Q764 -22 633 -22Z"/>
      <path fill="currentColor" transform="translate(217.6833984375 79) scale(0.0263671875 -0.0263671875)" d="M572 -22Q437 -22 333.0 16.5Q229 55 163.0 128.5Q97 202 78 306L357 354Q379 276 434.0 237.0Q489 198 581 198Q667 198 716.5 230.5Q766 263 766 313Q766 357 730.5 385.0Q695 413 622 428L429 468Q267 501 187.0 580.5Q107 660 107 785Q107 893 166.0 970.5Q225 1048 330.0 1090.0Q435 1132 577 1132Q709 1132 806.0 1095.5Q903 1059 963.0 992.0Q1023 925 1043 834L777 787Q760 844 711.5 880.5Q663 917 581 917Q507 917 457.0 886.0Q407 855 407 803Q407 761 439.5 732.0Q472 703 551 687L752 647Q914 614 993.0 539.5Q1072 465 1072 345Q1072 235 1008.0 152.5Q944 70 831.5 24.0Q719 -22 572 -22Z"/>
      <path fill="currentColor" transform="translate(246.02656249999998 79) scale(0.0263671875 -0.0263671875)" d="M683 1118V889H20V1118ZM174 1384H474V327Q474 274 497.5 248.5Q521 223 576 223Q593 223 624.0 227.5Q655 232 671 236L714 11Q664 -4 614.5 -10.0Q565 -16 520 -16Q352 -16 263.0 66.0Q174 148 174 301Z"/>
      <path fill="currentColor" transform="translate(263.901953125 79) scale(0.0263671875 -0.0263671875)" d="M633 -22Q462 -22 338.0 48.0Q214 118 147.5 247.0Q81 376 81 553Q81 726 147.0 856.0Q213 986 334.0 1059.0Q455 1132 618 1132Q728 1132 823.0 1097.0Q918 1062 990.0 991.5Q1062 921 1102.5 815.0Q1143 709 1143 565V481H204V669H996L856 619Q856 706 829.5 770.5Q803 835 750.5 870.5Q698 906 621 906Q543 906 488.5 870.0Q434 834 406.0 772.5Q378 711 378 632V499Q378 402 410.5 336.0Q443 270 501.5 237.0Q560 204 638 204Q691 204 734.0 219.0Q777 234 807.5 263.5Q838 293 854 336L1126 285Q1099 193 1032.0 123.5Q965 54 864.5 16.0Q764 -22 633 -22Z"/>
      <path fill="var(--primary)" transform="translate(294.169921875 79) scale(0.0263671875 -0.0263671875)" d="M571 0 49 1490H388L626 771Q669 635 713.0 471.5Q757 308 806 114H740Q788 310 830.0 472.5Q872 635 913 771L1143 1490H1480L970 0Z"/>
      <path fill="var(--primary)" transform="translate(332.5853515625 79) scale(0.0263671875 -0.0263671875)" d="M128 0V1118H428V0ZM278 1264Q210 1264 162.0 1309.0Q114 1354 114 1418Q114 1482 162.0 1527.0Q210 1572 278 1572Q346 1572 394.5 1527.5Q443 1483 443 1418Q443 1354 394.5 1309.0Q346 1264 278 1264Z"/>
      <path fill="var(--primary)" transform="translate(345.31914062500005 79) scale(0.0263671875 -0.0263671875)" d="M633 -22Q462 -22 338.0 48.0Q214 118 147.5 247.0Q81 376 81 553Q81 726 147.0 856.0Q213 986 334.0 1059.0Q455 1132 618 1132Q728 1132 823.0 1097.0Q918 1062 990.0 991.5Q1062 921 1102.5 815.0Q1143 709 1143 565V481H204V669H996L856 619Q856 706 829.5 770.5Q803 835 750.5 870.5Q698 906 621 906Q543 906 488.5 870.0Q434 834 406.0 772.5Q378 711 378 632V499Q378 402 410.5 336.0Q443 270 501.5 237.0Q560 204 638 204Q691 204 734.0 219.0Q777 234 807.5 263.5Q838 293 854 336L1126 285Q1099 193 1032.0 123.5Q965 54 864.5 16.0Q764 -22 633 -22Z"/>
      <path fill="var(--primary)" transform="translate(375.58710937500007 79) scale(0.0263671875 -0.0263671875)" d="M361 0 31 1118H346L443 705Q468 594 497.0 463.5Q526 333 550 175H516Q542 329 573.0 460.5Q604 592 631 705L733 1118H1009L1109 705Q1134 592 1165.0 461.5Q1196 331 1223 175H1189Q1213 330 1240.5 460.5Q1268 591 1294 705L1391 1118H1710L1378 0H1073L949 431Q931 496 913.0 574.5Q895 653 878.0 734.5Q861 816 843 887H896Q879 816 861.5 734.5Q844 653 826.0 574.0Q808 495 790 431L666 0Z"/>
      </g>
      </svg>
    </main>
  )
}
