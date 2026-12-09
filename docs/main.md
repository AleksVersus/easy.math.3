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

Если результат работы функции помещается в массив, одним из параметров функции указывается имя массива, в который должен быть помещён результат. Имена массивов, передаваемые в аргументах функций, должны записываться по общим правилам записи имён переменных для плеера.

### Работа с исходниками

Вы можете [скачать исходный код библиотеки с гитхаба](https://github.com/AleksVersus/easy.math.3/tree/main/%5Bsource%5D "Страница на гитхабе") и собрать собственный модуль лишь из тех функций, которые вам нужны.

Сборку рекомендуется осуществлять через билдер в Sublime Text из [пакета QSP для SublimeText](https://github.com/AleksVersus/JAD_for_QSP "Страница на гитхабе").

При включенном препроцессоре необходимо подключить файл `00_sets/_variables.qsps_` к сборке, чтобы все функции добавились в модуль, либо написать собственный файл с метками нужных функций и так же подключить его к сборке. Для примера, можно взять `project.json` из исходников.

## Условные обозначения и упрощения в руководстве

В руководстве приводятся примеры с результатами работы функции. Некоторые из таких примеров не являются валидным кодом QSP, и служат лишь для демонстрации вызова функций и результата, который они вернут. Чтобы превратить данные примеры в валидный код QSP, необходимо закомментировать часть с представленным результатом.

```qsp
! не валидный код QSP  
@em.zero(13) = '0000000000000'  
@em.zero(13,'1') = '1111111111111'  
@em.zero(13,'10') = '10101010101010101010101010'  
@em.zero(13,'a') = 'aaaaaaaaaaaaa'  
@em.zero(3,'bla') = 'blablabla'
```

```qsp
! валидный код QSP  
@em.zero(13) & ! ='0000000000000'  
@em.zero(13,'1') & ! ='1111111111111'  
@em.zero(13,'10') & ! ='10101010101010101010101010'  
@em.zero(13,'a') & ! ='aaaaaaaaaaaaa'  
@em.zero(3,'bla') & ! ='blablabla'
```

В списках параметров функции используются сокращения типа `$0`, `#1`, `3`, `%r`.

Число указывает на номер аргумента в массиве `args`. Если перед номером стоит префикс типа `$`, `#`, `%` (строка, число, кортеж), то аргумент обязательно должен быть этого типа. Если перед номером префикс типа не стоит, значит можно передавать значение любого типа.

`r`, `$r`, `#r`, `%r` — обозначают результат и его тип. Конкретно же это значение, которое помещается в переменную `result`.

## История версий

[Просмотреть историю версий](istorija_versij/index.md "История версий отдельной страницей")

## Функции

### 1. Вспомогательные функции
    
- [em.dergb](vspomogatelnye_funkcii/index.md#em.dergb) - получает составляющие цвета на основе числового кода цвета QSP.
- [em.str.get_word](vspomogatelnye_funkcii/index.md#em.str.get_word) - из строки вида `aaa|bbb|ccc|...|yyy|zzz` вычленяется подстрока, стоящая в указанной позиции.
- [em.str.in_regexp](vspomogatelnye_funkcii/index.md#em.str_in.regexp) - преобразует обычную строку к регулярному выражению, экранируя символы, являющиеся в регулярках специальными.
- [em.tag.get_cont](vspomogatelnye_funkcii/index.md#em.tag.get_cont) - получает значение сдвоенного тега.
- [em.tag.get_num](vspomogatelnye_funkcii/index.md#em.tag.get_num) - получает значение одиночного тега.
- [em.var.get_type](vspomogatelnye_funkcii/index.md#em.var.get_type) - получение типа переменной.

### 2. Операции над вещественными (дробными) числами

- [em.sqrt](operacii_s_drobnymi_chislami/index.md#em.sqrt) - вычисление корня квадратного.
- [em.add](operacii_s_drobnymi_chislami/index.md#em.add) - вычисление суммы рациональных чисел.
- [em.div](operacii_s_drobnymi_chislami/index.md#em.div) - вычисление частного от деления рациональных чисел.
- [em.mult](operacii_s_drobnymi_chislami/index.md#em.mult) - вычисление произведения рациональных чисел.
- [em.round](operacii_s_drobnymi_chislami/index.md#em.round) - округляет рациональное число.
- [em.simpl](operacii_s_drobnymi_chislami/index.md#em.simpl) - сравнение рациональных чисел.
- [em.indiv](operacii_s_drobnymi_chislami/index.md#em.indiv) - рациональное частное от деления двух целых чисел
- [em.divdigs](operacii_s_drobnymi_chislami/index.md#em.divdigs) - получает разрядность дробной части числа
- [em.dz](operacii_s_drobnymi_chislami/index.md#em.dz) - отсечение нулей в дробной части числа
- [em.undiv](operacii_s_drobnymi_chislami/index.md#em.undiv) - превращает рациональное число в целое

### 3. Логические операции

- [em.byte.add](logicheskie_operacii/index.md#em.byte.add) - "логическое" сложение
- [em.byte.dev](logicheskie_operacii/index.md#em.byte.dev) - "логическое" вычитание

### 4. Операции над текстом

- [em.arr.search](operacii_s_tekstom/index.md#em.arr.search) - производит поиск элемента массива, содержащего строку, соответствующую регулярному выражению.
- [em.gen_uuid](operacii_s_tekstom/index.md#em.gen_uuid) - генерирует UUID-подобный идентификатор.
- [em.str.random](operacii_s_tekstom/index.md#em.str.random) - генерирует строку случайных символов
- [em.str.slice](operacii_s_tekstom/index.md#em.str.slice) - вырезает из строки подстроку по номерам символов.
- [em.str.thin](operacii_s_tekstom/index.md#em.str.thin) - разрежение строки строкой-разделителем.
- [em.str.widetrim](operacii_s_tekstom/index.md#em.str.widetrim) - удаление прилегающих пробелов, символов табуляции и переводов строк, или символов преформатирования.
- [em.zero](operacii_s_tekstom/index.md#em.zero) - генерирует строку одинаковых символов

### 5. Операции над шестнадцатеричными числами

- [em.col.inv](operacii_s_shestnadcaterichnymi_chislami/index.md#em.col.inv) - инвертирование цвета в формате RRGGBB, т.е. преобразование цвета к совершенно противоположному.
- [em.col.add](operacii_s_shestnadcaterichnymi_chislami/index.md#em.col.add) - изменение цвета, записанного в шестнадцатеричном RGB.
- [em.col.in_rgb](operacii_s_shestnadcaterichnymi_chislami/index.md#em.col.in_rgb) - преобразование цвета из формата RRGGBB в формат rgb понятный QSP.
- [em.dec.in_col](operacii_s_shestnadcaterichnymi_chislami/index.md#em.dec.in_col) - превращает десятеричное число в шестнадцатеричное
- [em.dec.in_hex](operacii_s_shestnadcaterichnymi_chislami/index.md#em.dec.in_hex) - перевод из десятеричной системы в шестнадцатеричную
- [em.hex.add](operacii_s_shestnadcaterichnymi_chislami/index.md#em.hex.add) - сложение двух шестнадцатеричных чисел
- [em.hex.in_dec](operacii_s_shestnadcaterichnymi_chislami/index.md#em.hex.in_dec) - перевод из шестнадцатеричной системы в десятеричную

### 6. Операции над массивами

- [em.arr.print](operacii_s_massivami/index.md#em.arr.print) - вывод содержимого всех элементов массива в виде текста
- [em.fewArrs.print](operacii_s_massivami/index.md#em.fewarrs.print) - вывод содержимого нескольких массивов.
- [em.arr.clear](operacii_s_massivami/index.md#em.arr.clear) - удаление всех элементов массива, соответствующих указанному значению.
- [em.arr.concatenate](operacii_s_massivami/index.md#em.arr.concatenate) - объединение двух массивов в массив кортежей.
- [em.arr.enumerate](operacii_s_massivami/index.md#em.arr.enumerate) - на основе исходного массива генерирует массив кортежей типа `[значение, индекс]`.
- [em.arr.few_kill](operacii_s_massivami_stranica_2/0-79#em.arr.few_kill) - удаление нескольких элементов массива одной командой.
- [em.arr.fill](operacii_s_massivami_stranica_2/index.md#em.arr.fill) - упрощённое заполнение массива значениями;
- [em.arr.fill_rand](operacii_s_massivami_stranica_2/index.md#em.arr.fill_rand) - заполнение элементов массива случайными числами
- [em.arr.fill_strt](operacii_s_massivami_stranica_2/index.md#em.arr.fill_strt) - заполнение элементов массива подряд идущими числами.
- [em.arr.sort](operacii_s_massivami_stranica_2/index.md#em.arr.sort) - многофункциональная сортировка содержимого массива.
- [em.arr.restand](operacii_s_massivami_stranica_2/index.md#em.arr.restand) - перетасовка элементов массива в соответствии с таблицей перестановки.
- [em.arr.desort](operacii_s_massivami_stranica_2/index.md#em.arr.desort) - операция обратная сортировке.
- [em.arr.simpl](operacii_s_massivami_stranica_2/index.md#em.arr.simpl) - сравнение содержимого двух массивов.
- [em.arr.find](operacii_s_massivami_stranica_2/index.md#em.arr.find) - поиск максимального или минимального значения числового массива по указанной области и в заданных пределах.

### 7. Операции над целыми числами

- [em.abs](operacii_s_celymi_chislami/index.md#em.abs) - модуль от разности. `c=|a-b|`
- [em.digs](operacii_s_celymi_chislami/index.md#em.digs) - получение разрядности целого числа
- [em.even](operacii_s_celymi_chislami/index.md#em.even) - округление целых чисел до указанной разрядности
- [em.exp](operacii_s_celymi_chislami/index.md#em.exp) - возведение целого числа в степень.
- [em.log](operacii_s_celymi_chislami/index.md#em.log) - логарифмирование по указанному основанию.
- [em.random](operacii_s_celymi_chislami/index.md#em.random) - случайное число в указанных промежутках.
- [em.summ](operacii_s_celymi_chislami/index.md#em.summ) - подсчёт суммы всех элементов массива.

### 8. Работа с координатной сеткой

- [em.map.cell.get_coords](rabota_s_koordinatnoj_setkoj/index.md#em.map.cell.get_coords) - определяет координаты ячейки по текущему номеру ячейки.

### 9. Работа с HTML

- [em.html.clr_pref](rabota_s_html/index.md#em.html.clr_pref) - очищает текст с HTML-разметкой от символов преформатирования.
- [em.html.to_mnemonics](rabota_s_html/index.md#em.html.to_mnemonics) - заменяет в тексте с HTML-разметкой символы `<` и `>` на соответствующие мнемоники.

### 10. Работа с кортежами

- [em.tpl.get](rabota_s_kortezhami/index.md#em.tpl.get) - получает элемент кортежа по индексу.
- [em.tpl.unzip](rabota_s_kortezhami/index.md#em.tpl.unzip) - распаковывает кортеж в массив.

## Перспективы

Библиотека будет пополняться новыми функциями по мере необходимости, и если существование функции хоть как-то оправдано. Некоторые функции на сегодняшний день сделать невозможно - они будут либо слишком сложны, либо заметно снизят быстродействие игры. Вероятно, некоторые математические операции очень скоро будут встроены непосредственно в движок плеера, и необходимость в них отпадёт. Такие функции будут исключаться из последующих версий библиотеки. По возможности, алгоритмы будут упрощены и разгружены, а так же будут достраиваться необходимые для работы с функциями параметры.