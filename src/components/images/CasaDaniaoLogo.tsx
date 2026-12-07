import Image from "next/image";
import casaDamiaoLogo from "../../../public/images/logotipo-casa-damiao.png";

const CasaDamiaoImage = () => {
  return (
    <Image
      src={casaDamiaoLogo}
      width={160}
      height={160}
      alt="crianças a brincar"
    />
  );
};
export default CasaDamiaoImage;
