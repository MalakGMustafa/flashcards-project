import { expect } from 'chai';
import { shuffle } from '../src/Shuffle.js';

describe('Shuffle Function', () => {
  it('should return an array with same length', () => {
    const array = [1, 2, 3, 4];
    const shuffled = shuffle(array);

    expect(shuffled.length).to.equal(array.length);
  });

  it('should contain same elements', () => {
    const array = [1, 2, 3, 4];
    const shuffled = shuffle(array);

    expect(shuffled.sort()).to.deep.equal(array.sort());
  });

  it('should shuffle array order', () => {
    const array = [1, 2, 3, 4, 5, 6];
    const shuffled = shuffle(array);

    expect(shuffled).to.not.equal(array);
  });
});