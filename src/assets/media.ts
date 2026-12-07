import serviceDaycareSocialImg from './images/service_daycare_social_1796394765166.jpg';
import serviceHospedagemSuiteImg from './images/service_hospedagem_suite_1796394764620.jpg';
import tiaMaryBanhoCuidadoImg from './images/tia_mary_banho_cuidado_1796677901650.jpg';
import tiaMaryRecreacaoJardimImg from './images/tia_mary_recreacao_jardim_1796677901865.jpg';
import tiaMaryDescansoSuiteImg from './images/tia_mary_descanso_suite_1796677903420.jpg';
import tiaMaryContatoCaesImg from './images/tia_mary_contato_caes_1796677903205.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/Filmar_cachorros_sem_dar_zoom_1caf7c41_23ac2cb6.mp4'),
  aboutTiaMary: publicAsset(
    'assets/aistudio/SaveClip.App_751111416_17974846185097896_3214689989248506070_n_85726c53.jpg'
  ),
  serviceHospedagemSuite: serviceHospedagemSuiteImg,
  serviceDaycareSocial: serviceDaycareSocialImg,
  tiaMaryBanhoCuidado: tiaMaryBanhoCuidadoImg,
  tiaMaryRecreacaoJardim: tiaMaryRecreacaoJardimImg,
  tiaMaryDescansoSuite: tiaMaryDescansoSuiteImg,
  tiaMaryContatoCaes: tiaMaryContatoCaesImg,
};
