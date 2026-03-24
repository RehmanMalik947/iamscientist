import Svg, {
  Image,
  Path,
  Rect,
  Defs,
  G,
  ClipPath,
  Circle,
  LinearGradient,
  Stop,
} from 'react-native-svg';

export const LogoIcon = props => (
  <Svg width="170" height="170" viewBox="0 0 338 338" fill="none" {...props}>
    <Image width="338" height="338" href={require('../images/logo.png')} />
  </Svg>
);

export const SettingIcon = props => (
  <Svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M11.68 32L11.04 26.88C10.6933 26.7467 10.3664 26.5867 10.0592 26.4C9.752 26.2133 9.45227 26.0133 9.16 25.8L4.4 27.8L0 20.2L4.12 17.08C4.09333 16.8933 4.08 16.7131 4.08 16.5392V15.4608C4.08 15.2869 4.09333 15.1067 4.12 14.92L0 11.8L4.4 4.2L9.16 6.2C9.45333 5.98667 9.76 5.78667 10.08 5.6C10.4 5.41333 10.72 5.25333 11.04 5.12L11.68 0H20.48L21.12 5.12C21.4667 5.25333 21.7936 5.41333 22.1008 5.6C22.408 5.78667 22.7077 5.98667 23 6.2L27.76 4.2L32.16 11.8L28.04 14.92C28.0667 15.1067 28.08 15.2869 28.08 15.4608V16.5392C28.08 16.7131 28.0533 16.8933 28 17.08L32.12 20.2L27.72 27.8L23 25.8C22.7067 26.0133 22.4 26.2133 22.08 26.4C21.76 26.5867 21.44 26.7467 21.12 26.88L20.48 32H11.68ZM16.16 21.6C17.7067 21.6 19.0267 21.0533 20.12 19.96C21.2133 18.8667 21.76 17.5467 21.76 16C21.76 14.4533 21.2133 13.1333 20.12 12.04C19.0267 10.9467 17.7067 10.4 16.16 10.4C14.5867 10.4 13.2597 10.9467 12.1792 12.04C11.0987 13.1333 10.5589 14.4533 10.56 16C10.56 17.5467 11.0997 18.8667 12.1792 19.96C13.2587 21.0533 14.5856 21.6 16.16 21.6Z"
      fill="white"
    />
  </Svg>
);

export const UKIcon = props => (
  <Svg width="90" height="90" viewBox="0 0 90 90" {...props}>
    <Defs>
      <ClipPath id="clipUK">
        <Circle cx="45" cy="45" r="45" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#clipUK)">
      <Image
        width="90"
        height="90"
        href={require('../images/UK.png')}
        preserveAspectRatio="xMidYMid slice"
      />
    </G>
  </Svg>
);

export const USIcon = props => (
  <Svg width="90" height="90" viewBox="0 0 90 90" {...props}>
    <Defs>
      <ClipPath id="clipUS">
        <Circle cx="45" cy="45" r="45" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#clipUS)">
      <Image
        width="90"
        height="90"
        href={require('../images/US.png')}
        preserveAspectRatio="xMidYMid slice"
      />
    </G>
  </Svg>
);

export const MoreIcon = props => (
  <Svg width="90" height="90" viewBox="0 0 90 90" fill="none" {...props}>
    <G clipPath="url(#clip0_1_404)">
      <Path
        d="M30.5859 42.1875H11.6016C5.20436 42.1875 0 36.9831 0 30.5859V11.6016C0 5.20436 5.20436 0 11.6016 0H30.5859C36.9831 0 42.1875 5.20436 42.1875 11.6016V30.5859C42.1875 36.9831 36.9831 42.1875 30.5859 42.1875ZM11.6016 5.625C8.30602 5.625 5.625 8.30602 5.625 11.6016V30.5859C5.625 33.8815 8.30602 36.5625 11.6016 36.5625H30.5859C33.8815 36.5625 36.5625 33.8815 36.5625 30.5859V11.6016C36.5625 8.30602 33.8815 5.625 30.5859 5.625H11.6016Z"
        fill="#143C82"
      />
      <Path
        d="M78.3984 42.1875H59.4141C53.0169 42.1875 47.8125 36.9831 47.8125 30.5859V11.6016C47.8125 5.20436 53.0169 0 59.4141 0H78.3984C84.7956 0 90 5.20436 90 11.6016V30.5859C90 36.9831 84.7956 42.1875 78.3984 42.1875ZM59.4141 5.625C56.1185 5.625 53.4375 8.30602 53.4375 11.6016V30.5859C53.4375 33.8815 56.1185 36.5625 59.4141 36.5625H78.3984C81.694 36.5625 84.375 33.8815 84.375 30.5859V11.6016C84.375 8.30602 81.694 5.625 78.3984 5.625H59.4141Z"
        fill="#143C82"
      />
      <Path
        d="M68.9062 90C57.2752 90 47.8125 80.5373 47.8125 68.9062C47.8125 57.2752 57.2752 47.8125 68.9062 47.8125C80.5373 47.8125 90 57.2752 90 68.9062C90 80.5373 80.5373 90 68.9062 90ZM68.9062 53.4375C60.3768 53.4375 53.4375 60.3768 53.4375 68.9062C53.4375 77.4357 60.3768 84.375 68.9062 84.375C77.4357 84.375 84.375 77.4357 84.375 68.9062C84.375 60.3768 77.4357 53.4375 68.9062 53.4375Z"
        fill="#143C82"
      />
      <Path
        d="M30.5859 90H11.6016C5.20436 90 0 84.7956 0 78.3984V59.4141C0 53.0169 5.20436 47.8125 11.6016 47.8125H30.5859C36.9831 47.8125 42.1875 53.0169 42.1875 59.4141V78.3984C42.1875 84.7956 36.9831 90 30.5859 90ZM11.6016 53.4375C8.30602 53.4375 5.625 56.1185 5.625 59.4141V78.3984C5.625 81.694 8.30602 84.375 11.6016 84.375H30.5859C33.8815 84.375 36.5625 81.694 36.5625 78.3984V59.4141C36.5625 56.1185 33.8815 53.4375 30.5859 53.4375H11.6016Z"
        fill="#143C82"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_1_404">
        <Rect width="90" height="90" fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);

// Bottom Tabs Icon
export const HomeIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 47 47"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M42.24 17.5832L23.04 3.84009"
      stroke={props.color || 'white'}
      strokeWidth="3.84"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3.83984 17.5832L23.0398 3.84009"
      stroke={props.color || 'white'}
      strokeWidth="3.84"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.6001 36.4801V14.1475"
      stroke={props.color || 'white'}
      strokeWidth="3.84"
      strokeLinecap="round"
    />
    <Path
      d="M36.48 36.4801V14.1475"
      stroke={props.color || 'white'}
      strokeWidth="3.84"
      strokeLinecap="round"
    />
    <Path
      d="M9.6001 36.48H36.4801"
      stroke={props.color || 'white'}
      strokeWidth="3.84"
      strokeLinecap="round"
    />
  </Svg>
);

export const SearchIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 47 47"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M21.1203 36.48C29.6033 36.48 36.4803 29.6031 36.4803 21.12C36.4803 12.6369 29.6033 5.76001 21.1203 5.76001C12.6372 5.76001 5.76025 12.6369 5.76025 21.12C5.76025 29.6031 12.6372 36.48 21.1203 36.48Z"
      stroke={props.color || '#8C8787'}
      strokeWidth="3.84"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M40.3198 40.3198L31.9678 31.9678"
      stroke={props.color || '#8C8787'}
      strokeWidth="3.84"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ProfileIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 49 49"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.2083 14.1667C16.2083 12.0007 17.0687 9.92351 18.6003 8.39196C20.1318 6.86041 22.2091 6 24.375 6C26.5409 6 28.6182 6.86041 30.1497 8.39196C31.6813 9.92351 32.5417 12.0007 32.5417 14.1667C32.5417 16.3326 31.6813 18.4098 30.1497 19.9414C28.6182 21.4729 26.5409 22.3333 24.375 22.3333C22.2091 22.3333 20.1318 21.4729 18.6003 19.9414C17.0687 18.4098 16.2083 16.3326 16.2083 14.1667ZM16.2083 26.4167C13.5009 26.4167 10.9044 27.4922 8.98995 29.4066C7.07552 31.3211 6 33.9176 6 36.625C6 38.2495 6.64531 39.8074 7.79397 40.956C8.94263 42.1047 10.5005 42.75 12.125 42.75H36.625C38.2495 42.75 39.8074 42.1047 40.956 40.956C42.1047 39.8074 42.75 38.2495 42.75 36.625C42.75 33.9176 41.6745 31.3211 39.76 29.4066C37.8456 27.4922 35.2491 26.4167 32.5417 26.4167H16.2083Z"
      fill={props.color || '#8C8787'}
    />
  </Svg>
);

export const DownloadIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 47 47"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.60018 36.4801H36.4802C36.9894 36.4801 37.4778 36.6824 37.8378 37.0424C38.1979 37.4025 38.4002 37.8909 38.4002 38.4001C38.4002 38.9093 38.1979 39.3977 37.8378 39.7577C37.4778 40.1178 36.9894 40.3201 36.4802 40.3201H9.60018C9.09096 40.3201 8.6026 40.1178 8.24253 39.7577C7.88246 39.3977 7.68018 38.9093 7.68018 38.4001C7.68018 37.8909 7.88246 37.4025 8.24253 37.0424C8.6026 36.6824 9.09096 36.4801 9.60018 36.4801ZM24.9602 25.2961V3.84009H21.1202V25.2961L14.8936 19.0714L12.1787 21.7863L23.0402 32.6478L33.9016 21.7863L31.1867 19.0714L24.9602 25.2961Z"
      fill={props.color || '#8C8787'}
    />
  </Svg>
);

export const ToolIcon = props => (
  <Svg
    width={props.size || 24}
    height={((props.size || 24) * 33) / 41}
    viewBox="0 0 41 33"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M0 0V6.528H40.32V0H0ZM0 13.056V19.584H40.32V13.056H0ZM0 26.112V32.64H40.32V26.112H0Z"
      fill={props.color || '#8C8787'}
    />
  </Svg>
);

export const CourseIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M12 2L2 7L12 12L22 7L12 2Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2 17L12 22L22 17"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2 12V17"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CrownIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M5 15L3 6L8 9L12 3L16 9L21 6L19 15H5Z"
      fill={props.color || '#FFD700'}
      stroke={props.color || '#FFD700'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const HelpIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 47 47"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Rect x="10" y="10" width="11" height="11" rx="3" fill="#A855F7" />
    <Rect x="26" y="10" width="11" height="11" rx="3" fill="#A855F7" />
    <Rect x="10" y="26" width="11" height="11" rx="3" fill="#A855F7" />
    <Circle cx="31.5" cy="31.5" r="5.5" fill="#A855F7" />
  </Svg>
);

export const SelectIcon = props => (
  <Svg
    width={props.size || 14}
    height={((props.size || 14) * 10) / 14}
    viewBox="0 0 14 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M13.5743 0.322815C13.1443 -0.107741 12.4461 -0.107469 12.0156 0.322815L5.00004 7.3386L1.88195 4.22053C1.45139 3.78998 0.753472 3.78998 0.322917 4.22053C-0.107639 4.65109 -0.107639 5.34901 0.322917 5.77957L4.22036 9.67702C4.43551 9.89216 4.71761 10 4.99974 10C5.28188 10 5.56426 9.89243 5.7794 9.67702L13.5743 1.88182C14.0049 1.45156 14.0049 0.753343 13.5743 0.322815Z"
      fill={props.color || 'url(#paint0_linear_1_381)'}
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_1_381"
        x1="0.261226"
        y1="5.71429"
        x2="13.8972"
        y2="5.71429"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5865F1" />
        <Stop offset="1" stopColor="#2934B0" />
      </LinearGradient>
    </Defs>
  </Svg>
);

export const TestIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"
      stroke={props.color || '#A855F7'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <Path
      d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5C15 6.10457 14.1046 7 13 7H11C9.89543 7 9 6.10457 9 5Z"
      stroke={props.color || '#A855F7'}
      strokeWidth="2"
    />
    <Path
      d="M9 12L11 14L15 10"
      stroke={props.color || '#A855F7'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const FreeToolsIcon = props => (
  <Svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M10.5413 1.81749L9.95463 0.486679C9.66824 -0.162226 8.74678 -0.162226 8.46092 0.486679L7.8743 1.81749C7.79226 2.00389 7.64336 2.15279 7.45696 2.23484L6.12614 2.82146C5.4767 3.10785 5.4767 4.02931 6.12614 4.31517L7.45696 4.90179C7.64327 4.98377 7.79232 5.13282 7.8743 5.31913L8.46092 6.64995C8.74678 7.29939 9.66824 7.29939 9.95463 6.64995L10.5413 5.31913C10.6232 5.13282 10.7723 4.98377 10.9586 4.90179L12.2894 4.31517C12.9383 4.02931 12.9383 3.10785 12.2894 2.82146L10.9586 2.23484C10.7722 2.15279 10.6233 2.00389 10.5413 1.81749ZM2.89705 5.06788L3.29097 5.96112C3.3458 6.08622 3.44588 6.18629 3.57098 6.24166L4.46369 6.63558C4.90019 6.82721 4.90019 7.44578 4.46369 7.63795L3.57098 8.03187C3.44582 8.08696 3.34576 8.18682 3.29044 8.31187L2.89652 9.20511C2.70488 9.64109 2.08632 9.64109 1.89415 9.20511L1.50023 8.31187C1.44503 8.18692 1.34518 8.08706 1.22022 8.03187L0.326981 7.63795C-0.108994 7.44631 -0.108994 6.82721 0.326981 6.63504L1.22022 6.24112C1.34532 6.18629 1.4454 6.08622 1.50023 5.96112L1.89415 5.06788C2.08579 4.63243 2.70488 4.63243 2.89705 5.06788ZM7.64806 9.09971L7.97172 9.83539C8.0175 9.93813 8.09947 10.0206 8.20275 10.0659L8.93842 10.3906C9.01824 10.4261 9.08606 10.4839 9.13366 10.5571C9.18126 10.6304 9.2066 10.7158 9.2066 10.8032C9.2066 10.8905 9.18126 10.976 9.13366 11.0492C9.08606 11.1224 9.01824 11.1803 8.93842 11.2157L8.20275 11.5404C8.09974 11.5858 8.01737 11.668 7.97172 11.7709L7.64806 12.5061C7.61268 12.586 7.55483 12.654 7.48155 12.7017C7.40826 12.7494 7.32269 12.7749 7.23524 12.7749C7.14779 12.7749 7.06222 12.7494 6.98894 12.7017C6.91565 12.654 6.8578 12.586 6.82242 12.5061L6.4977 11.7709C6.45229 11.6679 6.3701 11.5856 6.26721 11.5399L5.53207 11.2157C5.45225 11.1803 5.38442 11.1224 5.33682 11.0492C5.28922 10.976 5.26388 10.8905 5.26388 10.8032C5.26388 10.7158 5.28922 10.6304 5.33682 10.5571C5.38442 10.4839 5.45225 10.4261 5.53207 10.3906L6.26721 10.0659C6.37021 10.0205 6.45258 9.93828 6.49824 9.83539L6.82242 9.09971C6.85787 9.01989 6.91572 8.95207 6.98895 8.90447C7.06217 8.85687 7.14764 8.83153 7.23498 8.83153C7.32231 8.83153 7.40778 8.85687 7.48101 8.90447C7.55423 8.95207 7.61261 9.01989 7.64806 9.09971Z"
      fill="#E01CF4"
    />
  </Svg>
);

export const PaidToolsIcon = props => (
  <Svg
    width="19"
    height="16"
    viewBox="0 0 19 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M18.5293 3.36896V5.05344H17.6871V5.89568H16.8448V9.26465H16.0026V11.7914H15.1603V13.4759H14.3181V15.1603H4.2112V13.4759H3.36896V11.7914H2.52672V9.26465H1.68448V5.89568H0.842241V5.05344H0V3.36896H0.842241V2.52672H2.52672V3.36896H3.36896V5.05344H2.52672V5.89568H3.36896V6.73793H4.2112V7.58017H5.89568V6.73793H6.73793V5.05344H7.58017V3.36896H8.42241V2.52672H7.58017V0.842241H8.42241V0H10.1069V0.842241H10.9491V2.52672H10.1069V3.36896H10.9491V5.05344H11.7914V6.73793H12.6336V7.58017H14.3181V6.73793H15.1603V5.89568H16.0026V5.05344H15.1603V3.36896H16.0026V2.52672H17.6871V3.36896H18.5293Z"
      fill="#FFC553"
    />
  </Svg>
);

export const ClockIcon = props => (
  <Svg
    width={props.size || 12}
    height={props.size || 12}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 6V12L16 14"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const StudentsIcon = props => (
  <Svg
    width={props.size || 12}
    height={props.size || 12}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M23 21V19C22.9993 18.1137 22.7044 17.2524 22.1614 16.5523C21.6184 15.8522 20.8581 15.3516 20 15.13"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25393 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75607 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const LessonsIcon = props => (
  <Svg
    width={props.size || 12}
    height={props.size || 12}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 8L16 12L10 16V8Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ForwardIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M5 12H19M19 12L13 6M19 12L13 18"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const MedalIcon = props => (
  <Svg
    width={props.size || 40}
    height={props.size || 40}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Circle
      cx="20"
      cy="20"
      r="14"
      fill="#FFD700"
      stroke="#FFB800"
      strokeWidth="2"
    />
    <Circle
      cx="20"
      cy="20"
      r="9"
      stroke="#FFB800"
      strokeWidth="1"
      strokeDasharray="2 2"
    />
    <Path
      d="M17 21H23"
      stroke="#B8860B"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <Path
      d="M20 15V25"
      stroke="#B8860B"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </Svg>
);

export const StudentIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M12 2L2 7L12 12L22 7L12 2Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2 17L12 22L22 17"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2 12V17"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M22 12V17"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle
      cx="12"
      cy="15"
      r="3"
      stroke={props.color || 'white'}
      strokeWidth="2"
    />
  </Svg>
);

export const OrganizationIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M12 2V6M12 6H5V11M12 6H19V11M5 11H3V15H7V11H5ZM19 11H17V15H21V11H19ZM12 11H10V15H14V11H12Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CheckIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M20 6L9 17L4 12"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const StarFilledIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill={props.color || '#FFD700'}
      stroke={props.color || '#FFD700'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const StarHalfIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77V2Z"
      fill={props.color || '#FFD700'}
      stroke={props.color || '#FFD700'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 2L8.91 8.26L2 9.27L7 14.14L5.82 21.02L12 17.77V2Z"
      stroke={props.color || '#FFD700'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const StarOutlineIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      stroke={props.color || '#FFD700'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const GlobeIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Circle
      cx="12"
      cy="12"
      r="10"
      stroke={props.color || 'white'}
      strokeWidth="2"
    />
    <Path
      d="M2 12H22"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <Path
      d="M12 22C14.7614 22 17 17.5228 17 12C17 6.47715 14.7614 2 12 2C9.23858 2 7 6.47715 7 12C7 17.5228 9.23858 22 12 22Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
    />
  </Svg>
);

export const CCIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Rect
      x="2"
      y="5"
      width="20"
      height="14"
      rx="2"
      stroke={props.color || 'white'}
      strokeWidth="2"
    />
    <Path
      d="M10 10.5C10 9.67157 9.32843 9 8.5 9H6.5C5.67157 9 5 9.67157 5 10.5V13.5C5 14.3284 5.67157 15 6.5 15H8.5C9.32843 15 10 14.3284 10 13.5"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M19 10.5C19 9.67157 18.3284 9 17.5 9H15.5C14.6716 9 14 9.67157 14 10.5V13.5C14 14.3284 14.6716 15 15.5 15H17.5C18.3284 15 19 14.3284 19 13.5"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CodeBlockIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M16 18L22 12L16 6"
      stroke={props.color || '#4A90E2'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8 6L2 12L8 18"
      stroke={props.color || '#4A90E2'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14 4L10 20"
      stroke={props.color || '#4A90E2'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const PlayIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M5 3L19 12L5 21V3Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const DocumentIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14 2V8H20"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ChevronDownIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M6 9L12 15L18 9"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ChevronUpIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M18 15L12 9L6 15"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export const ChatIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M21 11.5C21 16.1944 16.9706 20 12 20C10.5185 20 9.12453 19.6603 7.89429 19.0573C7.52125 18.8744 7.08586 18.8856 6.72147 19.088L3.37452 20.9474C2.86872 21.2284 2.25996 20.806 2.37684 20.2405L3.14668 16.5173C3.20876 16.217 3.12596 15.9059 2.92388 15.6795C1.7224 14.3333 1 12.5556 1 10.6111C1 6.13095 5.92487 2.5 12 2.5C16.9706 2.5 21 6.30556 21 11.5Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export const SendIcon = props => (
  <Svg
    width={props.size || 24}
    height={props.size || 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M22 2L11 13"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M22 2L15 22L11 13L2 9L22 2Z"
      stroke={props.color || 'white'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
