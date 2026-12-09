---
sidebar-position: "-1"
---

# [easy.math.qsp v. 3.2.0](https://github.com/AleksVersus/easy.math.3/releases "Скачать последнюю версию библиотеки со страницы релизов")

Библиотека математических функций для [Quest Soft Player](https://qsp.org)

Разрабатывалась для плееров версий 5.9.0 — это: [классический плеер](https://qsp.org/index.php?option=com_content&view=article&id=64&Itemid=87) версии 5.9.0 и [qSpider](https://github.com/QSPFoundation/qspider) версии [1.2.0] и выше. Не гарантируется правильная работа на плеерах иных версий. Некоторые функции имеют ограничения на значение числовых аргументов, это связано с используемыми плеером библиотеками. Для разных версий плеера могут быть разные ограничения, поэтому внимательно читайте документацию к плееру, под который разрабатываете игру.

По всем вопросам и предложениям обращаться:

- aleksversus@mail.ru, lex666endless@gmail.com
- Вконтакте: [id40090736](https://vk.com/id40090736) (сейчас я практически не имею доступа в вк)
- Бусти: [boosty.to/aleksversus](https://boosty.to/aleksversus)

Изначально библиотека создавалась для обеспечения нужд игры [МАГИКОН](http://aleksversus.narod.ru/index/magicon_fb/0-65).

Поддержать проект можно, подписавшись на Boosty: [aleksversus](https://boosty.to/aleksversus).

## Подключение и использование

Предполагается, что вы читали [справку по QSP](http://wiki.qsp.org/), пробовали писать игры и уже знаете, что такое локации, подпрограммы (процедуры) и функции, чем отличаются текстовые и числовые переменные, что такое аргументы и для чего они нужны.

Чтобы использовать функции библиотеки при написании своей игры, сделайте следующее:

1. Скачайте архив с библиотекой [со страницы релизов](https://github.com/AleksVersus/easy.math.3/releases/ "Скачать последнюю версию библиотеки со страницы релизов"), и распакуйте в папку, где лежит ваша игра. В папке с вашей игрой должна появиться папка `"lib"`.
2. В своей игре на самой первой локации, в поле "выполнить при посещении" введите
  ```qsp
	inclib 'lib\easy.math.qsp'
  ```
3. Теперь вы можете пользоваться функциями библиотеки.

Все функции библиотеки вызываются с помощью ключевого слова `FUNC`( ) - для получения числовых значений, и `$FUNC`( ) - для получения текстовых значений.

Исключением являются функции, результат которых записывается в массив. Такие функции вызываются оператором `GOSUB`, или `GS`.

```qsp
$FUNC('em.foo',<аргумент_0>,<аргумент_1>,<аргумент_2>,<аргумент_3>,<аргумент_4>)
```

Аргументы могут быть текстовыми или числовыми в зависимости от требований и назначения функции.

Можно использовать неявный вызов функций, если вам так удобнее. Функции, которые явно вызываются через `GOSUB`, не вернут результат даже при неявном вызове.

```qsp
@em.foo(<аргумент_0>,<аргумент_1>,<аргумент_2>,<аргумент_3>,<аргумент_4>)
```

Далее все примеры будут писаться для варианта с неявным вызовом.

Библиотека работает с переменными, имена которых включают префиксы, соответствующие названиям локаций, чтобы избежать пересечений с именами переменных, которые вы используете в своих играх. Если функция может принимать в качестве аргумента имя переменной/массива, удостоверьтесь, что значения локальных переменных в этой функии не перекроют передаваемые вами значения.

Все переменные, использующиеся функциями, после - уничтожаются.

Если результат работы функции помещается в массив, одним из параметров функции указывается имя массива, в который должен быть помещён результат. Имена массивов, передаваемые в аргументах функций, должны записываться по общим правилам записи имён переменных для плеера: текстовые массивы - с символом `$` перед именем, числовые - без символа `$` перед именем. Само имя не должно содержать символа `$`, и других запрещённых символов.

В руководстве приводятся примеры с результатами работы функции. Некоторые из таких примеров не являются валидным кодом QSP, и служат лишь для демонстрации вызова функций и результата, который они вернут. Чтобы превратить данные примеры в валидный код QSP, необходимо закомментировать часть с представленным результатом.

```qsp
! не валидный код QSP  
@em.zero(13)='0000000000000'  
@em.zero(13,'1')='1111111111111'  
@em.zero(13,'10')='10101010101010101010101010'  
@em.zero(13,'a')='aaaaaaaaaaaaa'  
@em.zero(3,'bla')='blablabla'
```

```qsp
! валидный код QSP  
@em.zero(13) & ! ='0000000000000'  
@em.zero(13,'1') & ! ='1111111111111'  
@em.zero(13,'10') & ! ='10101010101010101010101010'  
@em.zero(13,'a') & ! ='aaaaaaaaaaaaa'  
@em.zero(3,'bla') & ! ='blablabla'
```

### Работа с исходниками

Вы можете [скачать исходный код библиотеки с гитхаба](https://github.com/AleksVersus/easy.math.3/tree/main/%5Bsource%5D "Страница на гитхабе") и собрать собственный модуль лишь из тех функций, которые вам нужны.

Сборку рекомендуется осуществлять через билдер в Sublime Text из [пакета QSP для SublimeText](https://github.com/AleksVersus/JAD_for_QSP "Страница на гитхабе").

При включенном препроцессоре необходимо подключить файл `00_sets/_variables.qsps_` к сборке, чтобы все функции добавились в модуль, либо написать собственный файл с метками нужных функций и так же подключить его к сборке. Для примера, можно взять `project.json` из исходников.

## История версий

[Просмотреть историю версий](../easy.math/istorija_versij/0-83.html "История версий отдельной страницей")

## Функции

### 1. Вспомогательные функции
    
- [em.dergb](../easy.math/vspomogatelnye_funkcii/0-74.html#rergb) - получает составляющие цвета на основе числового кода цвета QSP.
- [em.str.get_word](../easy.math/vspomogatelnye_funkcii/0-74.html#em_str_getword) - из строки вида `aaa|bbb|ccc|...|yyy|zzz` вычленяется подстрока, стоящая в указанной позиции.
- [em.str.in_regexp](../easy.math/vspomogatelnye_funkcii/0-74.html#em_str_in_regexp) - преобразует обычную строку к регулярному выражению, экранируя символы, являющиеся в регулярках специальными.
- [em.tag.get_cont](../easy.math/vspomogatelnye_funkcii/0-74.html#em_tag_getcont) - получает значение сдвоенного тега.
- [em.tag.get_num](../easy.math/vspomogatelnye_funkcii/0-74.html#em_tag_getnum) - получает значение одиночного тега.
- [em.var.get_type](../easy.math/vspomogatelnye_funkcii/0-74.html#em_var_gettype) - получение типа переменной.

### 2. Операции над вещественными (дробными) числами

- [em.sqrt](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_sqrt) - вычисление корня квадратного.
- [em.add](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_add) - вычисление суммы рациональных чисел.
- [em.div](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_div) - вычисление частного от деления рациональных чисел.
- [em.mult](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_mult) - вычисление произведения рациональных чисел.
- [em.round](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_round) - округляет рациональное число.
- [em.simpl](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_simpl) - сравнение рациональных чисел.
- [em.indiv](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_indiv) - рациональное частное от деления двух целых чисел
- [em.divdigs](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_divdigs) - получает разрядность дробной части числа
- [em.dz](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_dz) - отсечение нулей в дробной части числа
- [em.undiv](../easy.math/operacii_s_drobnymi_chislami/0-75.html#em_undiv) - превращает рациональное число в целое

### 3. Логические операции

- [em.byte.add](../easy.math/logicheskie_operacii/0-76.html#em_byte_add) - "логическое" сложение
- [em.byte.dev](../easy.math/logicheskie_operacii/0-76.html#em_byte_dev) - "логическое" вычитание

### 4. Операции над текстом

- [em.arr.search](../easy.math/operacii_s_tekstom/0-77.html#em_arr_search) - производит поиск элемента массива, содержащего строку, соответствующую регулярному выражению.
- [em.gen_uuid](../easy.math/operacii_s_tekstom/0-77.html#em_gen_uuid) - генерирует UUID-подобный идентификатор.
- [em.str.random](../easy.math/operacii_s_tekstom/0-77.html#em_str_random) - генерирует строку случайных символов
- [em.str.slice](../easy.math/operacii_s_tekstom/0-77.html#em_str_slice) - вырезает из строки подстроку по номерам символов.
- [em.str.thin](../easy.math/operacii_s_tekstom/0-77.html#em_str_thin) - разрежение строки строкой-разделителем.
- [em.str.widetrim](../easy.math/operacii_s_tekstom/0-77.html#em_str_widetrim) - удаление прилегающих пробелов, символов табуляции и переводов строк, или символов преформатирования.
- [em.zero](../easy.math/operacii_s_tekstom/0-77.html#em_zero) - генерирует строку одинаковых символов

### 5. Операции над шестнадцатеричными числами

- [em.col.inv](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_col_inv) - инвертирование цвета в формате RRGGBB, т.е. преобразование цвета к совершенно противоположному.
- [em.col.add](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_col_add) - изменение цвета, записанного в шестнадцатеричном RGB.
- [em.col.in_rgb](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_col_inrgb) - преобразование цвета из формата RRGGBB в формат rgb понятный QSP.
- [em.dec.in_col](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_dec_incol) - превращает десятеричное число в шестнадцатеричное
- [em.dec.in_hex](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_dec_inhex) - перевод из десятеричной системы в шестнадцатеричную
- [em.hex.add](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_hex_add) - сложение двух шестнадцатеричных чисел
- [em.hex.in_dec](../easy.math/operacii_s_shestnadcaterichnymi_chislami/0-78.html#em_hex_indec) - перевод из шестнадцатеричной системы в десятеричную

### 6. Операции над массивами

- [em.arr.print](../easy.math/operacii_s_massivami/0-79.html#em_arr_print) - вывод содержимого всех элементов массива в виде текста
- [em.fewArrs.print](../easy.math/operacii_s_massivami/0-79.html#em_fewarrs_print) - вывод содержимого нескольких массивов.
- [em.arr.clear](../easy.math/operacii_s_massivami/0-79.html#em_arr_clear) - удаление всех элементов массива, соответствующих указанному значению.
- [em.arr.concatenate](../easy.math/operacii_s_massivami/0-79.html#em_arr_concatenate) - объединение двух массивов в массив кортежей.
- [em.arr.enumerate](../easy.math/operacii_s_massivami/0-79.html#em_arr_enumerate) - на основе исходного массива генерирует массив кортежей типа `[значение, индекс]`.
- [em.arr.few_kill](http://aleksversus.narod.ru/index/operacii_s_massivami_stranica_2/0-79#em_arr_few_kill) - удаление нескольких элементов массива одной командой.
- [em.arr.fill](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_fill) - упрощённое заполнение массива значениями;
- [em.arr.fill_rand](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_randFill) - заполнение элементов массива случайными числами
- [em.arr.fill_strt](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_strtFill) - заполнение элементов массива подряд идущими числами.
- [em.arr.sort](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_sort) - многофункциональная сортировка содержимого массива.
- [em.arr.restand](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_restand) - перетасовка элементов массива в соответствии с таблицей перестановки.
- [em.arr.desort](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_desort) - операция обратная сортировке.
- [em.arr.simpl](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_simpl) - сравнение содержимого двух массивов.
- [em.arr.find](../easy.math/operacii_s_massivami_stranica_2/0-80.html#em_arr_find) - поиск максимального или минимального значения числового массива по указанной области и в заданных пределах.

### 7. Операции над целыми числами

- [em.abs](../easy.math/operacii_s_celymi_chislami/0-81.html#em_abs) - модуль от разности. `c=|a-b|`
- [em.digs](../easy.math/operacii_s_celymi_chislami/0-81.html#em_digs) - получение разрядности целого числа
- [em.even](../easy.math/operacii_s_celymi_chislami/0-81.html#em_even) - округление целых чисел до указанной разрядности
- [em.exp](../easy.math/operacii_s_celymi_chislami/0-81.html#em_exp) - возведение целого числа в степень.
- [em.log](../easy.math/operacii_s_celymi_chislami/0-81.html#em_log) - логарифмирование по указанному основанию.
- [em.random](../easy.math/operacii_s_celymi_chislami/0-81.html#em_random) - случайное число в указанных промежутках.
- [em.summ](../easy.math/operacii_s_celymi_chislami/0-81.html#em_summ) - подсчёт суммы всех элементов массива.

### 8. Работа с координатной сеткой

- [em.map.cell.get_coords](../easy.math/rabota_s_koordinatnoj_setkoj/0-82.html#em_map_cell_getcoords) - определяет координаты ячейки по текущему номеру ячейки.

### 9. Работа с HTML

- [em.html.clr_pref](../easy.math/rabota_s_html/0-89.html#em_html_clr_pref) - очищает текст с HTML-разметкой от символов преформатирования.
- [em.html.to_mnemonics](../easy.math/rabota_s_html/0-89.html#em_html_to_mnemonics) - заменяет в тексте с HTML-разметкой символы `<` и `>` на соответствующие мнемоники.

### 10. Работа с кортежами

- [em.tpl.get](../easy.math/rabota_s_kortezhami/0-96.html#em_tpl_get) - получает элемент кортежа по индексу.
- [em.tpl.unzip](../easy.math/rabota_s_kortezhami/0-96.html#em_tpl_unzip) - распаковывает кортеж в массив.

## Перспективы

Библиотека будет пополняться новыми функциями по мере необходимости, и если существование функции хоть как-то оправдано. Некоторые функции на сегодняшний день сделать невозможно - они будут либо слишком сложны, либо заметно снизят быстродействие игры. Вероятно, некоторые математические операции очень скоро будут встроены непосредственно в движок плеера, и необходимость в них отпадёт. Такие функции будут исключаться из последующих версий библиотеки. По возможности, алгоритмы будут упрощены и разгружены, а так же будут достраиваться необходимые для работы с функциями параметры.