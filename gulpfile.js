import gulp from 'gulp';
import shell from 'gulp-shell';

const parcel = () =>
  gulp.src('index.html').pipe(
    shell([
      'npx parcel index.html --dist-dir dist --open'
    ])
  );

const test = () =>
  gulp.src('*').pipe(shell(['npx mocha test/shuffle.js']));

const cypress = () =>
  gulp.src('*').pipe(shell(['npx cypress run']));

export { parcel, test, cypress };

export default parcel;