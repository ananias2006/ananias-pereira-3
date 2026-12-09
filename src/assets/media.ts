import contactHappyDogImg from './images/contact_happy_dog_1796394767481.jpg';
import vetConsultaDomiciliarImg from './images/vet_consulta_domiciliar_1796843506887.jpg';
import vetVacinasPrevencaoImg from './images/vet_vacinas_prevencao_1796843507687.jpg';
import vetMicrochipagemCuidadoImg from './images/vet_microchipagem_cuidado_1796843507595.jpg';
import vetCirurgiaRecuperacaoImg from './images/vet_cirurgia_recuperacao_1796843508265.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/Colocar_imagem_na_hero_page_6477f272_40961b1b.mp4'),
  aboutVetVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQMthyyzydYWQP2ATs6xvFo0z-XZQPsWCzo7ytTWP_mVHU_DXZFBUD8FzGXV7CTYt3Qe5S0-MtPk9R-IFHIOsmkw4bxIaUeCjvUkAjk_2f35206e.mp4'
  ),
  vetConsultaDomiciliar: vetConsultaDomiciliarImg,
  vetVacinasPrevencao: vetVacinasPrevencaoImg,
  vetMicrochipagemCuidado: vetMicrochipagemCuidadoImg,
  vetCirurgiaRecuperacao: vetCirurgiaRecuperacaoImg,
  contactPetsHome: contactHappyDogImg,
};
