---
sidebar-position: 7.5
customProps:
  page-number: "0-80"
---

### Операции над массивами. Страница 2

#### em.arr.fill

Упрощённое заполнение массива значениями.

``$args[`0`]``- название массива, элементы которого необходимо заполнить (тип значений определяется по префиксу!).  
``%args[`1`]`` - кортеж значений, которые нужно поместить в массив.  
 ``args[`2`]`` - номер элемента, с которого необходимо начать.

##### Результат работы функции:

```qsp
@em.arr.fill('mass', [123, 234, 345])  
  
mass[0] = 123  
mass[1] = 234  
mass[2] = 345
```

#### em.arr.fill_rand

Генерирует случайные числа и заполняет ими указанный массив. Если массив существует, новые значения затрут уже имеющиеся.

``$args[`0`]``- название массива, элементы которого необходимо сформировать (исследуемый массив), обязательный параметр  
 ``args[`1`]`` - количество формируемых элементов, обязательный параметр  
``%args[`2`]`` - [нижняя, верхняя] границs случайного числа (по умолчанию - [0, 1000]).  
 ``args[`3`]`` - номер элемента, с которого необходимо начать.

##### Результат работы функции:

```qsp
@em.arr.fill_rand('mass1',8)  
  
mass1[0]=574  
mass1[1]=668  
mass1[2]=413  
mass1[3]=765  
mass1[4]=478  
mass1[5]=205  
mass1[6]=701  
mass1[7]=272  
  
@em.arr.fill_rand('mass2', 6, [], 2)  
  
mass2[0]=0  
mass2[1]=0  
mass2[2]=174  
mass2[3]=371  
mass2[4]=69  
mass2[5]=732  
mass2[6]=334  
mass2[7]=950  
  
@em.arr.fill_rand('mass', 6, [10, 20], 2)  
  
mass[0]=0  
mass[1]=0  
mass[2]=12  
mass[3]=19  
mass[4]=19  
mass[5]=13  
mass[6]=10  
mass[7]=17
```

#### em.arr.fill_strt

Заполняет массив порядковыми числами. Если массив существует, его значения будут перезаписаны.

``$args[`0`]``- название массива, элементы которого необходимо сформировать (исследуемый массив), обязательный параметр  
 ``args[`1`]`` - количество формируемых элементов, обязательный параметр  
``%args[`2`]`` - [нижняя, верхняя] границы чисел. В каких пределах вести заполнение.  
 ``args[`3`]`` - с какого элемента начинать заполнение.  
 ``args[`4`]`` - шаг, по умолчанию 1.

##### Результат работы функции:

```qsp
@em.arr.fill_strt('a',8)  
  
a[0]=0  
a[1]=1  
a[2]=2  
a[3]=3  
a[4]=4  
a[5]=5  
a[6]=6  
a[7]=7  
  
@em.arr.fill_strt('b',8,[0,4])  
  
b[0]=0  
b[1]=1  
b[2]=2  
b[3]=3  
b[4]=4  
b[5]=0  
b[6]=1  
b[7]=2  
  
@em.arr.fill_strt('v',8,[2,0])  
  
v[0]=2  
v[1]=1  
v[2]=0  
v[3]=2  
v[4]=1  
v[5]=0  
v[6]=2  
v[7]=1  
  
@em.arr.fill_strt('g',8,[3,5],2)  
  
g[0]=0  
g[1]=0  
g[2]=3  
g[3]=4  
g[4]=5  
g[5]=3  
g[6]=4  
g[7]=5  
g[8]=3  
g[9]=4
```

#### em.arr.sort

Программа сортирует значения массива (используется метод сортировки "пузырьком"). Результатом работы программы могут быть три разных массива. Направление сортировки: от нулевого элемента к последнему.

``$args[`0`]`` - название массива, элементы которого необходимо отсортировать (исследуемый массив), обязательный параметр  
``#args[`1`]`` - порядок сортировки: `0` (по умолчанию) - от меньшего к большему, `1` - от большего к меньшему.  
``$args[`2`]`` - имя массива, в который будут помещены исходные номера элементов исследуемого массива в порядке сортировки. Например, если при сортировке местами поменялись первый и второй элемент, первый элемент указанного массива получит номер 2, а второй - 1.  
``$args[`3`]`` - название массива результатов, т.е. массива, в который будут переданы результаты сортировки. Если не указано, массивом результатов становится исследуемый.

##### Результат работы функции:

###### Простая сортировка. Результат записывается в исходный массив.

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-UnFunc">@em.arr.fill_rand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Генерируем массив случайных чисел</span></td>
</tr>
<tr>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>, <span class="Monokai-Numeric">1</span>)</span></td>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(1) Сортируем полученный массив</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Исследуемый массив после сортировки</td>
<td class="Monokai-Table__Cell">Изменение в позициях элементов массива</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(1)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell">new_mass</td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
old_mass[0]=157
<br>old_mass[1]=250
<br>old_mass[2]=709
<br>old_mass[3]=413
<br>old_mass[4]=532
<br>old_mass[5]=779
<br>old_mass[6]=730
<br>old_mass[7]=565
</td>
<td class="Monokai-Table__Cell">
old_mass[0]=779
<br>old_mass[1]=730
<br>old_mass[2]=709
<br>old_mass[3]=565
<br>old_mass[4]=532
<br>old_mass[5]=413
<br>old_mass[6]=250
<br>old_mass[7]=157
</td>
<td class="Monokai-Table__Cell">не указано в параметрах</td>
<td class="Monokai-Table__Cell">не указано в параметрах</td>
</tr>
</tbody></table>
</div>

###### Обратная сортировка с получением позиций. Результат записывается в исходный массив.

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.fill_rand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Генерируем массив случайных чисел</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(1) Сортируем полученный массив вниз</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Исследуемый массив после сортировки</td>
<td class="Monokai-Table__Cell">Изменение в позициях элементов массива</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(1)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell">new_mass</td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
old_mass[0]=966
<br>old_mass[1]=812
<br>old_mass[2]=796
<br>old_mass[3]=304
<br>old_mass[4]=678
<br>old_mass[5]=118
<br>old_mass[6]=901
<br>old_mass[7]=132
</td>
<td class="Monokai-Table__Cell">
old_mass[0]=118
<br>old_mass[1]=132
<br>old_mass[2]=304
<br>old_mass[3]=678
<br>old_mass[4]=796
<br>old_mass[5]=812
<br>old_mass[6]=901
<br>old_mass[7]=966
</td>
<td class="Monokai-Table__Cell">
em_array[0]=5
<br>em_array[1]=7
<br>em_array[2]=3
<br>em_array[3]=4
<br>em_array[4]=2
<br>em_array[5]=1
<br>em_array[6]=6
<br>em_array[7]=0
</td>
<td class="Monokai-Table__Cell">не указано в параметрах</td>
</tr>
</tbody></table>
</div>

###### Обратная сортировка с получением позиций. Результат записывается в новый массив.

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'$old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Сортировка текстовых значений массива</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Исследуемый массив после сортировки</td>
<td class="Monokai-Table__Cell">Изменение в позициях элементов массива</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">$old_mass</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell">new_mass</td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
$old_mass[0]=88ff88<br>
$old_mass[1]=ff00ff<br>
$old_mass[2]=0ff0f8<br>
$old_mass[3]=ffffff<br>
$old_mass[4]=8888ff<br>
$old_mass[5]=fff8f8
</td>
<td class="Monokai-Table__Cell">
$old_mass[0]=0ff0f8<br>
$old_mass[1]=8888ff<br>
$old_mass[2]=88ff88<br>
$old_mass[3]=ff00ff<br>
$old_mass[4]=fff8f8<br>
$old_mass[5]=ffffff
</td>
<td class="Monokai-Table__Cell">
em_array[0]=2<br>
em_array[1]=4<br>
em_array[2]=0<br>
em_array[3]=1<br>
em_array[4]=5<br>
em_array[5]=3
</td>
<td class="Monokai-Table__Cell">параметр не задан</td>
</tr>
</tbody></table>
</div>

###### Простая сортировка текстовых значений с получением позиций. Результат записывается в исходный массив.

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'$old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Сортировка текстовых значений массива</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Исследуемый массив после сортировки</td>
<td class="Monokai-Table__Cell">Изменение в позициях элементов массива</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">$old_mass</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell">new_mass</td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
$old_mass[0]=88ff88<br>
$old_mass[1]=ff00ff<br>
$old_mass[2]=0ff0f8<br>
$old_mass[3]=ffffff<br>
$old_mass[4]=8888ff<br>
$old_mass[5]=fff8f8
</td>
<td class="Monokai-Table__Cell">
$old_mass[0]=0ff0f8<br>
$old_mass[1]=8888ff<br>
$old_mass[2]=88ff88<br>
$old_mass[3]=ff00ff<br>
$old_mass[4]=fff8f8<br>
$old_mass[5]=ffffff
</td>
<td class="Monokai-Table__Cell">
em_array[0]=2<br>
em_array[1]=4<br>
em_array[2]=0<br>
em_array[3]=1<br>
em_array[4]=5<br>
em_array[5]=3
</td>
<td class="Monokai-Table__Cell">параметр не задан</td>
</tr>
</tbody></table>
</div>

Наверное необходимо пояснить смысл столбца `"Изменения в позициях элементов"`, прежде чем переходить к следующей функции. Покажу на примере предпоследней таблицы.

В массиве `old_mass` число `967` было в нулевой позиции (было значением нулевого элемента). После сортировки оно было помещено в седьмую позицию, поэтому в массиве `em_array` в седьмую позицию добавлен номер старой позиции элемента со значением `967`.

Далее число `629`, которое в массиве `old_mass` было в первой позиции, переместилось в пятую позицию массива результатов (`new_mass`). Поэтому в массиве `em_array` в пятую позицию был добавлен номер `1`.

Для чего это нужно. Используя массив результатов и массив фиксации позиций (`em_array`) можно вернуть исходное состоние массива, или изменить другие массивы соответственно массиву результатов.

**ВНИМАНИЕ!!!** Во избежание ошибок не следует хранить в массиве одновременно текстовые и числовые значения!

#### em.arr.restand

Процедура перетасовывает элементы массива согласно сведениям в массиве фиксации.

``$args[`0`]``- массив, данные в котором необходимо перетасовать (исследуемый)  
``$args[`1`]`` - массив фиксации, где находится список, согласно которому тасуются элементы  
``$args[`2`]`` - массив результатов - сюда помещается итог перетасовки, если не указан результат помещается в исходный массив.

##### Результат работы функции:

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.fill_rand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span>)</span></td>
<td style="vertical-align: top;"><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Генерируем значения опорного массива (для примера)</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-String">0</span>,<span class="Monokai-String">'em_array'</span>)</span></td>
<td style="vertical-align: top;"><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(1) Сортировка значений в опорном массиве</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.restand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'$arr_mass'</span>,<span class="Monokai-String">'em_array'</span>,<span class="Monokai-String">$new_mass'</span></span><span class="Monokai-Qbracket">)</span></td>
<td style="vertical-align: top;"><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(2) Перетасовка значений из исходного массива в соответствии с данными из массива фиксации позиций</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Опорный массив до сортировки</td>
<td class="Monokai-Table__Cell">Опорный массив после сортировки</td>
<td class="Monokai-Table__Cell">Массив фиксации позиций</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell">$arr_mass</td>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(1)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell"><code class="em-string">(2)</code></td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
$arr_mass[0]=голова<br>
$arr_mass[1]=плечи<br>
$arr_mass[2]=грудь<br>
$arr_mass[3]=живот<br>
$arr_mass[4]=бёдра<br>
$arr_mass[5]=колени<br>
$arr_mass[6]=икры<br>
$arr_mass[7]=ступни
</td>
<td class="Monokai-Table__Cell">
old_mass[0]=722<br>
old_mass[1]=136<br>
old_mass[2]=788<br>
old_mass[3]=177<br>
old_mass[4]=780<br>
old_mass[5]=97<br>
old_mass[6]=649<br>
old_mass[7]=75
</td>
<td class="Monokai-Table__Cell">
old_mass[0]=75<br>
old_mass[1]=97<br>
old_mass[2]=136<br>
old_mass[3]=177<br>
old_mass[4]=649<br>
old_mass[5]=722<br>
old_mass[6]=780<br>
old_mass[7]=788
</td>
<td class="Monokai-Table__Cell">
em_array[0]=7<br>
em_array[1]=5<br>
em_array[2]=1<br>
em_array[3]=3<br>
em_array[4]=6<br>
em_array[5]=0<br>
em_array[6]=4<br>
em_array[7]=2
</td>
<td class="Monokai-Table__Cell">
$new_mass[0]=ступни<br>
$new_mass[1]=колени<br>
$new_mass[2]=плечи<br>
$new_mass[3]=живот<br>
$new_mass[4]=икры<br>
$new_mass[5]=голова<br>
$new_mass[6]=бёдра<br>
$new_mass[7]=грудь
</td>
</tr>
</tbody></table>
</div>

#### em.arr.desort

Процедура, восстанавливающая состояние массива до сортировки по значениям в массиве фиксации.

``$args[`0`]``- массив, данные в котором необходимо восстановить (исследуемый)  
``$args[`1`]`` - массив фиксации, где находится список, согласно которому тасуются элементы  
``$args[`2`]`` - массив результатов - сюда помещается итог перетасовки, если не указан результат помещается в исходный массив.

##### Результат работы функции:

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.fill_rand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(0) Генерируем случайный массив</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-String">0</span>,<span class="Monokai-String">'em_array'</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(1) Сортируем значения в массиве</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.desort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'old_mass'</span>,<span class="Monokai-String">'em_array'</span>,<span class="Monokai-String">'new_mass'</span>)</span></td>
<td><span class="Monokai-Comment">&nbsp;&nbsp;&nbsp;(2) Восстановление массива к исходному состоянию</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив до сортировки</td>
<td class="Monokai-Table__Cell">Исследуемый массив после сортировки</td>
<td class="Monokai-Table__Cell">Массив фиксации позиций</td>
<td class="Monokai-Table__Cell">Массив результатов</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(1)</code></td>
<td class="Monokai-Table__Cell">em_array</td>
<td class="Monokai-Table__Cell"><code class="em-string">(2)</code></td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
old_mass[0]=949<br>
old_mass[1]=913<br>
old_mass[2]=269<br>
old_mass[3]=901<br>
old_mass[4]=257<br>
old_mass[5]=561<br>
old_mass[6]=529<br>
old_mass[7]=293
</td>
<td class="Monokai-Table__Cell">
old_mass[0]=257<br>
old_mass[1]=269<br>
old_mass[2]=293<br>
old_mass[3]=529<br>
old_mass[4]=561<br>
old_mass[5]=901<br>
old_mass[6]=913<br>
old_mass[7]=949
</td>
<td class="Monokai-Table__Cell">
em_array[0]=4<br>
em_array[1]=2<br>
em_array[2]=7<br>
em_array[3]=6<br>
em_array[4]=5<br>
em_array[5]=3<br>
em_array[6]=1<br>
em_array[7]=0
</td>
<td class="Monokai-Table__Cell">
new_mass[0]=949<br>
new_mass[1]=913<br>
new_mass[2]=269<br>
new_mass[3]=901<br>
new_mass[4]=257<br>
new_mass[5]=561<br>
new_mass[6]=529<br>
new_mass[7]=293
</td>
</tr>
</tbody></table>
</div>

#### em.arr.simpl

Процедура сравнения содержимого двух массивов.

``$args[`0`]``- первый массив (исследуемый).  
``$args[`1`]`` - второй массив (исследуемый).  
``$args[`2`]`` - управляющая конструкция:

- Если указано пустое значение - массивы сравниваются на предмет полной идентичности.
- Если указано `[simp]` - массивы сортируются по одинаковым правилам и вновь сравниваются. Такое сравнение называется сравнением на подобие, т.е. в обоих массивах присутствуют одинаковые элементы, но расположенные в разном порядке. Сортировка производится во временные массивы и на исследуемые массивы не влияет.
- Если указано `[conc]` массивы сравниваются на совпадение хотя бы одного элемента.
- Если при сравнении необходимо исключить пустые ячейки, необходимо добавить управляющее слово `[se]` или `[space exclude]` к управляющей конструкции.

##### Результат работы функции:

`result` - принимает два значения:

- `1` - массивы идентичны, подобны, либо в них есть совпадающие элементы (в зависимости от условий сравнения)
- `0` - сравнение показало, что массивы не идентичны, не подобны, или не имеют совпадающих элементов (в зависимости от условий сравнения)

<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.fill_rand</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'mass1'</span>,<span class="Monokai-Numeric">8</span>)</span></td>
<td><span class="Monokai-Comment">(0) Генерируем случайный массив</span></td>
</tr>
<tr>
<td><span class="Monokai-Operator">copyarr</span>&nbsp;<span class="Monokai-String">'mass2'</span>,<span class="Monokai-String">'mass1'</span></td>
<td><span class="Monokai-Comment">(1) Создаём точную копию массива</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.sort</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">''</span>,<span class="Monokai-String">''</span>,<span class="Monokai-String">'mass3'</span>)</span></td>
<td><span class="Monokai-Comment">(2) Сортируем значения и помещаем их в новый массив</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.simpl</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass2'</span>)</span></td>
<td><span class="Monokai-Comment">(3) Сравниваем на идентичность идентичные массивы</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.simpl</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass3'</span>)</span></td>
<td><span class="Monokai-Comment">(4) Сравниваем на идентичность подобные массивы</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@em.arr.simpl</span><span class="Monokai-Qbracket">(<span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass3'</span>,<span class="Monokai-String">'[simp]'</span>)</span></td>
<td><span class="Monokai-Comment">(5) Сравниваем на подобие подобные массивы</span></td>
</tr>
</tbody></table>

<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">Исследуемый массив</td>
<td class="Monokai-Table__Cell">Полностью идентичный массив</td>
<td class="Monokai-Table__Cell">Массив с тем же набором элементов, но отсортированный</td>
<td class="Monokai-Table__Cell">результат абсолютного сравнения mass1 и mass2</td>
<td class="Monokai-Table__Cell">результат абсолютного сравнения mass1 и mass3</td>
<td class="Monokai-Table__Cell">результат сравнения на подобие mass1 и mass3</td>
</tr>
<tr>
<td class="Monokai-Table__Cell"><code class="em-string">(0)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(1)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(2)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(3)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(4)</code></td>
<td class="Monokai-Table__Cell"><code class="em-string">(5)</code></td>
</tr>
<tr>
<td class="Monokai-Table__Cell">
mass1[0]=455<br>
mass1[1]=705<br>
mass1[2]=967<br>
mass1[3]=452<br>
mass1[4]=829<br>
mass1[5]=84<br>
mass1[6]=983<br>
mass1[7]=824
</td>
<td class="Monokai-Table__Cell">
mass2[0]=455<br>
mass2[1]=705<br>
mass2[2]=967<br>
mass2[3]=452<br>
mass2[4]=829<br>
mass2[5]=84<br>
mass2[6]=983<br>
mass2[7]=824
</td>
<td class="Monokai-Table__Cell">
mass3[0]=983<br>
mass3[1]=967<br>
mass3[2]=829<br>
mass3[3]=824<br>
mass3[4]=705<br>
mass3[5]=455<br>
mass3[6]=452<br>
mass3[7]=84
</td>
<td class="Monokai-Table__Cell">1</td>
<td class="Monokai-Table__Cell">0</td>
<td class="Monokai-Table__Cell">1</td>
</tr>
</tbody></table>

Сравнение текстовых значений массивов происходит аналогично. Если хотя бы у одного из массивов будет стоять выбор по текстовым значениям (т.е. имя массива будет начинаться с $), будут сравниваться текстовые значения.

#### em.arr.find

Функция производит поиск максимального или минимального значения в массиве. В отличие от функций `MAX` и `MIN` можно указать область и пределы поиска, а так же запросить позицию найденного элемента. Если ни одно число по указанным параметрам не подходит, функция возвращает слово `false`.

``$args[`0`]`` - название массива. Поиск проводится среди значений, определённых префиксом типа (%, $).  
``$args[`1`]`` - управление (можно комбинировать):

- `[max]` - поиск максимального значения (по умолчанию);
- `[min]` - поиск минимального значения;

``%args[`2`]`` - кортеж границ [от какого, до какого] элемента вести поиск.  
``%args[`3`]`` - кортеж пределов [нижний предел числа, верхний предел числа] (по умолчанию минимальное и максимальное число в массиве).

##### Результат работы функции:

Результат работы функции всегда возвращается в виде кортежа [позиция, значение].

###### Заготовленный массив:

```qsp
mass[0]=574  
mass[1]=668  
mass[2]=413  
mass[3]=765  
mass[4]=478  
mass[5]=205  
mass[6]=701  
mass[7]=272
```

###### Поиск максимального значения:

```qsp
@em.arr.find('mass','[max]') = [3,765]
```

###### Поиск максимального значения в указанной области:

```qsp
@em.arr.find('mass','[max]',[0,2]) = [1,668]
```

###### Поиск минимального значения в заданных пределах:

```qsp
@em.arr.find('mass','[min]',[],[400,600]) = [2,413]
```

###### Поиск минимального значения в заданных пределах и в указанной области:

```qsp
@em.arr.find('mass','[min]',[3,6],[400,600]) = [4,478]
```

###### Поиск невозможного значения в заданных пределах и в указанной области:

```qsp
@em.arr.find('mass','[min]',[3,6],[900,1000]) = [-1,0]
```