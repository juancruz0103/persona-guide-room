import { describe, expect, it } from 'vitest';
import { personaImage, personaThumb, pickImage } from './images';

describe('imágenes de Revival', () => {
  it('la captura propia reemplaza a la de Golden sin mezclar miniaturas', () => {
    const golden = { izanagi: 'golden' }, goldenThumbs = { izanagi: 'golden-sm' };
    expect(pickImage('izanagi', {}, {}, golden, goldenThumbs)).toEqual({ src: 'golden', thumb: 'golden-sm' });
    expect(pickImage('izanagi', { izanagi: 'propia' }, {}, golden, goldenThumbs)).toEqual({ src: 'propia', thumb: undefined });
    expect(pickImage('izanagi', { izanagi: 'propia' }, { izanagi: 'propia-sm' }, golden, goldenThumbs)).toEqual({ src: 'propia', thumb: 'propia-sm' });
  });

  it('encuentra imagen y miniatura', () => {
    expect(personaImage('izanagi')).toBeTruthy();
    expect(personaThumb('izanagi')).toBeTruthy();
  });
});
