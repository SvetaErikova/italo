const $ = global.$;

// Задача для копирования .glb файлов
$.gulp.task("glb:dev", () => {
  return $.gulp
    .src(`${$.path.src}/glb/**/*.{glb,bin}`) // Источник .glb файлов
    .pipe($.plumber()) // Обработка ошибок
    .pipe($.gulp.dest(`${$.path.assets}/glb`)) // Путь назначения
});
