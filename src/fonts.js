import { Global } from '@emotion/react'

const Fonts = () => (
  <Global
    styles={`
      @font-face {
        font-family: 'BlenderProBold';
        src: url('./fonts/BlenderProBold.eot');
        src: url('./fonts/BlenderProBold.eot') format('embedded-opentype'),
             url('./fonts/BlenderProBold.woff2') format('woff2'),
             url('./fonts/BlenderProBold.woff') format('woff'),
             url('./fonts/BlenderProBold.ttf') format('truetype'),
             url('./fonts/BlenderProBold.svg#BlenderProBold') format('svg');
    },
   
      `
    }
  />
)

export default Fonts