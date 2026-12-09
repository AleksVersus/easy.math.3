---
sidebar-position: 7.0
customProps:
  page-number: "0-79"
---

# Операции над массивами. Страница 1

## em.arr.desort

Процедура, восстанавливающая состояние массива до сортировки по значениям в массиве фиксации.

- `$0`- массив, данные в котором необходимо восстановить (исходный). 
- `$1` - массив фиксации, где находится список, согласно которому тасуются элементы (опорный).
- `$2` - массив результатов - сюда помещается итог перетасовки; если не указан, результат помещается в исходный массив.

**_Результат работы функции:_**

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@@em.arr.fill_rand</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span></td>
<td><span class="Monokai-Comment">(0) Генерируем случайный массив</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-String">0</span>,<span class="Monokai-String">'em_array'</span></td>
<td><span class="Monokai-Comment">(1) Сортируем значения в массиве</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.desort</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-String">'em_array'</span>,<span class="Monokai-String">'new_mass'</span></td>
<td><span class="Monokai-Comment">(2) Восстановление массива к исходному состоянию</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив до сортировки</td>
<td class="Monokai-Table__Cell">исходный массив после сортировки</td>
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


## em.arr.simpl

Процедура сравнения содержимого двух массивов.

- `$0`- первый массив (исходный).  
- `$1` - второй массив (исходный).
- `$2` - управляющая конструкция:
	- Если указано пустое значение - массивы сравниваются на предмет полной идентичности.
	- Если указано `[simp]` - массивы сортируются по одинаковым правилам и вновь сравниваются. Такое сравнение называется сравнением на подобие, т.е. в обоих массивах присутствуют одинаковые элементы, но расположенные в разном порядке. Сортировка производится во временные массивы и на исходные массивы не влияет.
	- Если указано `[conc]` массивы сравниваются на совпадение хотя бы одного элемента.
	- Если при сравнении необходимо исключить пустые ячейки, необходимо добавить управляющее слово `[se]` или `[space exclude]` к управляющей конструкции.
- `#r` - одно из двух значений:
	- `1` - массивы идентичны, подобны, либо в них есть совпадающие элементы (в зависимости от условий сравнения).
	- `0` - сравнение показало, что массивы не идентичны, не подобны, или не имеют совпадающих элементов (в зависимости от условий сравнения).

**_Результат работы функции:_**

<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@@em.arr.fill_rand</span> <span class="Monokai-String">'mass1'</span>,<span class="Monokai-Numeric">8</span></td>
<td><span class="Monokai-Comment">(0) Генерируем случайный массив</span></td>
</tr>
<tr>
<td><span class="Monokai-Operator">copyarr</span>&nbsp;<span class="Monokai-String">'mass2'</span>,<span class="Monokai-String">'mass1'</span></td>
<td><span class="Monokai-Comment">(1) Создаём точную копию массива</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'mass1'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">''</span>,<span class="Monokai-String">'mass3'</span></td>
<td><span class="Monokai-Comment">(2) Сортируем значения и помещаем их в новый массив</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.simpl</span> <span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass2'</span></td>
<td><span class="Monokai-Comment">(3) Сравниваем на идентичность идентичные массивы</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.simpl</span> <span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass3'</span></td>
<td><span class="Monokai-Comment">(4) Сравниваем на идентичность подобные массивы</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.simpl</span> <span class="Monokai-String">'mass1'</span>,<span class="Monokai-String">'mass3'</span>,<span class="Monokai-String">'[simp]'</span></td>
<td><span class="Monokai-Comment">(5) Сравниваем на подобие подобные массивы</span></td>
</tr>
</tbody></table>

<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив</td>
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

Сравнение текстовых значений или кортежей происходит аналогично.

## em.arr.sort

Программа сортирует значения массива (используется метод сортировки "пузырьком"). Результатом работы программы могут быть три разных массива. Направление сортировки: от нулевого элемента к последнему.

- `$0` - - название массива, элементы которого необходимо отсортировать (исходный массив), обязательный параметр
- `#1` - - порядок сортировки: `0` (по умолчанию) - от меньшего к большему, `1` - от большего к меньшему.
- `$2` - - имя массива, в который будут помещены исходные номера элементов исходного массива в порядке сортировки. Например, если при сортировке местами поменялись первый и второй элемент, первый элемент указанного массива получит номер 2, а второй - 1.
`$3` - название массива результатов, т.е. массива, в который будут переданы результаты сортировки. Если не указано, массивом результатов становится исходный.

**_Результат работы функции:_**

**Простая сортировка. Результат записывается в исходный массив.**

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-UnFunc">@em.arr.fill_rand</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span></td>
<td><span class="Monokai-Comment">(0) Генерируем массив случайных чисел</span></td>
</tr>
<tr>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'old_mass'</span>, <span class="Monokai-Numeric">1</span></td>
<td class="Monokai-Command-Table__Cell"><span class="Monokai-Comment">(1) Сортируем полученный массив</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив до сортировки</td>
<td class="Monokai-Table__Cell">исходный массив после сортировки</td>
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

**_Обратная сортировка с получением позиций. Результат записывается в исходный массив._**

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@em.arr.fill_rand</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">8</span></td>
<td><span class="Monokai-Comment">(0) Генерируем массив случайных чисел</span></td>
</tr>
<tr>
<td><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span></td>
<td><span class="Monokai-Comment">(1) Сортируем полученный массив вниз</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив до сортировки</td>
<td class="Monokai-Table__Cell">исходный массив после сортировки</td>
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

**_Обратная сортировка с получением позиций. Результат записывается в новый массив._**

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'$old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span></td>
<td><span class="Monokai-Comment">(0) Сортировка текстовых значений массива</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив до сортировки</td>
<td class="Monokai-Table__Cell">исходный массив после сортировки</td>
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

**_Простая сортировка текстовых значений с получением позиций. Результат записывается в исходный массив._**

<div class="Monokai-Code">
<table class="Monokai-Command-Table">
<tbody><tr>
<td><span class="Monokai-UnFunc">@@em.arr.sort</span> <span class="Monokai-String">'$old_mass'</span>,<span class="Monokai-Numeric">0</span>,<span class="Monokai-String">'em_array'</span></td>
<td><span class="Monokai-Comment">(0) Сортировка текстовых значений массива</span></td>
</tr>
</tbody></table>
<p class="avs-article-p"></p>
<table class="Monokai-Table">
<tbody><tr>
<td class="Monokai-Table__Cell">исходный массив до сортировки</td>
<td class="Monokai-Table__Cell">исходный массив после сортировки</td>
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

На примере предпоследней таблицы объясню смысл столбца `"Изменения в позициях элементов"` (опорный массив).

В массиве `old_mass` число `967` было в нулевой позиции (было значением нулевого элемента). После сортировки оно было помещено в седьмую позицию, поэтому в массиве `em_array` в седьмую позицию добавлен номер старой позиции элемента со значением `967`.

Далее число `629`, которое в массиве `old_mass` было в первой позиции, переместилось в пятую позицию массива результатов (`new_mass`). Поэтому в массиве `em_array` в пятую позицию был добавлен номер `1`.

Для чего это нужно. Используя массив результатов и массив фиксации позиций (`em_array`, для краткости этот массив называется опорный) можно вернуть исходное состояние массива, или изменить другие массивы соответственно массиву результатов.

**ВНИМАНИЕ!!!** Во избежание ошибок не следует хранить в массиве одновременно текстовые и числовые значения!

## em.arr.print

Иногда необходимо просмотреть содержимое массива, или записать его в удобном виде в переменную. Для этого приходится вводить цикличиские конструкции непосредственно в код. Данная функция предназначена для того, чтобы избавить Вас от необходимости строить такие конструкции каждый раз. Достаточно указать аргументом имя массива и функция вернёт в результате столбец со значениями.

`$0`- имя массива, содержимое которого необходимо просмотреть.  
`$1` - управляющая конструкция. Можно использовать три команды в любых комбинациях:

- `[only result]` - выводит только содержимое массива, не показывая его названия и номера ячеек.
- `[trim]` - отсекает прилегающие пробелы и символы табуляции при выводе значения элемента массива.
- `[with last]` - разрешает добавление разделителя к последнему значению.

- `%2` - - начало и окончание вывода (кортеж с номерами элементов, с какого по какой выводить, включительно).
`$3` - разделитель, который нужно поместить между значениями при режиме `[only result]`. По умолчанию перенос строки. Если разделитель не нужен указывается `/se`

**_Примеры вызова функции:_**

```qsp
*pl @em.arr.print('mass')  
     - выведет на экран числовые значения массива 'mass'  
*pl @em.arr.print('$mass')  
     - выведет на экран текстовые значения массива '$mass'  
*pl @em.arr.print('$mass','[only Result]')  
     - выведет на экран только содержимое массива '$mass'
```

**_Результаты вызова функции:_**

**_Заготовленный массив:_**

```qsp
$a[]='нулевая ячейка'  
$a[]=' первая ячейка '  
$a[]=' вторая ячейка'  
$a[]=''  
$a[]=(1,2,3,5,6)  
$a[]=' пятая ячейка'  
$a[]=''  
$a[]='седьмая ячейка'
```

**_Вывод массива:_**

```qsp
@em.arr.print('$a')=  
"$a[0]='нулевая ячейка'  
$a[1]='   первая ячейка   '  
$a[2]=' вторая ячейка'  
$a[3]=''  
$a[4]='[1,2,3,5,6]'  
$a[5]='   пятая ячейка'  
$a[6]=''  
$a[7]='седьмая ячейка'  
"
```

**_Выводим исключительно значения массива:_**

```qsp
@em.arr.print('$a','[only result]')=  
"нулевая ячейка  
   первая ячейка     
  вторая ячейка  
  
[1,2,3,5,6]  
   пятая ячейка  
  
седьмая ячейка  
"
```

**_Выводим значения массива с отсечением прилегающих пробелов в каждом значении:_**

```qsp
@em.arr.print('$a','[trim]')=  
"$a[0]='нулевая ячейка'  
$a[1]='первая ячейка'  
$a[2]='вторая ячейка'  
$a[3]=''  
$a[4]='[1,2,3,5,6]'  
$a[5]='пятая ячейка'  
$a[6]=''  
$a[7]='седьмая ячейка'  
"
```

**_Выводим исключительно значения массива, со второго по пятый элемент, включительно, с отсечением прилегающих пробелов в каждом значении; в качестве разделителя используем вертикальную черту:_**

```qsp
@em.arr.print('$a','[trim] [only result]',[2,5],'|')=  
"вторая ячейка||[1,2,3,5,6]|пятая ячейка"
```

**_Выводим исключительно значения массива, со второго по пятый элемент, включительно, с отсечением прилегающих пробелов в каждом значении; в качестве разделителя используем вертикальную черту; добавляем разделитель в конце:_**

```qsp
@em.arr.print('$a','[trim] [only result] [with last]',[2,5],'|')=  
"вторая ячейка||[1,2,3,5,6]|пятая ячейка|"
```

## em.fewArrs.print

Данная функция позволяет выводить на экран содержимое сразу нескольких массивов, для сравнения например.

По умолчанию функция выводит содержимое всех массивов в виде таблицы, однако вывод таблицей можно отключить, использовав в последнем аргументе управляющую конструкцию `[no table]`. Последним аргументом может быть как имя массива так и управляющая конструкция. Функция считает управляющей конструкцией всякую строку в последнем аргументе, в которой между непробельными символами находится пробельный (или другой недопустимый знак). Прилегающие пробелы в остальных аргументах уничтожаются, поэтому вы можете записать имя массива в аргументе скажем так `" $mass "` (апострофы по правилам QSP для записи текстовых значений). Если же вы допустите в имени массива ошибку, функция известит вас об этом.

- `%0` - имена массивов, содержимое которых необходимо просмотреть.

``$args[`18 ... 1`]`` - управляющая конструкция. Записывается последним аргументом. Можно использовать следующие конструкции в любых комбинациях:

- `[only result]` - выводит только содержимое массивов, не показывая их названий и номеров ячеек. Таблица при этом на экран выводиться не будет.
- `[no table]` - выводит массивы на экран, но не облекает их в таблицу.
- `[range onscreen:N-M]` - указываем границы вывода, N и M — номера элементов.
- `[empty:TEXT]` - Замена стандартному значению, если все массивы окажутся пустыми.

**_Результаты вызова функции:_**

**_Заготовленные массивы:_**

```qsp
$a[]='нулевая ячейка'  
$a[]=' первая ячейка '  
$a[]=' вторая ячейка'  
$a[]=''  
$a[]='четвёртая'' ячейка'  
$a[]=" пятая яче'йка"  
$a[]=''  
$a[]='седьмая ячейка'  
  
$b[]='нулевая ячейка'  
$b[]=' первая ячейка '  
$b[]=' вторая ячейка'  
$b[]='3'  
$b[]=(3,5,6,'string',6)  
$b[]=' пятая ячейка'  
$b[]='6'  
$b[]='7'
```

**_Вывод двух массивов:_**

```qsp
@em.fewArrs.print('$a','$b')=
```

<table class="Monokai-String" style="color:#8dd6a5;border:1px solid;border-spacing:0.3em;">
<tbody><tr>
<td style="border:1px solid;border-spacing:0.3em;">#</td>
<td style="border:1px solid;border-spacing:0.3em;">$a</td>
<td style="border:1px solid;border-spacing:0.3em;">$b</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">0</td>
<td style="border:1px solid;border-spacing:0.3em;">нулевая ячейка</td>
<td style="border:1px solid;border-spacing:0.3em;">нулевая ячейка</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">1</td>
<td style="border:1px solid;border-spacing:0.3em;">первая ячейка</td>
<td style="border:1px solid;border-spacing:0.3em;">первая ячейка</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">2</td>
<td style="border:1px solid;border-spacing:0.3em;">&nbsp;вторая ячейка</td>
<td style="border:1px solid;border-spacing:0.3em;">&nbsp;&nbsp;вторая ячейка</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">3</td>
<td style="border:1px solid;border-spacing:0.3em;">&nbsp;</td>
<td style="border:1px solid;border-spacing:0.3em;">3</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">4</td>
<td style="border:1px solid;border-spacing:0.3em;">четвёртая' ячейка</td>
<td style="border:1px solid;border-spacing:0.3em;">[3,5,6,'string',6]</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">5</td>
<td style="border:1px solid;border-spacing:0.3em;">пятая яче'йка</td>
<td style="border:1px solid;border-spacing:0.3em;">пятая ячейка</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">6</td>
<td style="border:1px solid;border-spacing:0.3em;">&nbsp;</td>
<td style="border:1px solid;border-spacing:0.3em;">6</td>
</tr>
<tr>
<td style="border:1px solid;border-spacing:0.3em;">7</td>
<td style="border:1px solid;border-spacing:0.3em;">седьмая ячейка</td>
<td style="border:1px solid;border-spacing:0.3em;">7</td>
</tr>
</tbody></table>

**_Вывод двух массивов, только значения:_**

```qsp
@em.fewArrs.print('$a','$b','[only result]')=  
"нулевая ячейка  нулевая ячейка  
   первая ячейка       первая ячейка     
 вторая ячейка   вторая ячейка  
    3  
четвёртая' ячейка   [3,5,6,'string',6]  
   пятая яче'йка       пятая ячейка  
    6  
седьмая ячейка  7"
```

**_Вывод двух массивов, без таблицы:_**

```qsp
@em.fewArrs.print('$a','$b','[no table]')=  
"$a[0]='нулевая ячейка'  &   $b[0]='нулевая ячейка'  
$a[1]='   первая ячейка   ' &   $b[1]='   первая ячейка   '  
$a[2]=' вторая ячейка'  &   $b[2]=' вторая ячейка'  
$a[3]=''    &   $b[3]='3'  
$a[4]='четвёртая'' ячейка'  &   $b[4]='[3,5,6,''string'',6]'  
$a[5]='   пятая яче''йка'   &   $b[5]='   пятая ячейка'  
$a[6]=''    &   $b[6]='6'  
$a[7]='седьмая ячейка'  &   $b[7]='7'"
```

**_Вывод двух пустых массивов:_**

```qsp
@em.fewArrs.print('$c','$d')=  
"All your massives are empty."
```

**_Ошибочное написание имени массива:_**

```qsp
@em.fewArrs.print('$a','$b','[no table]','$f')=  
"Error: Array's name is not correct. ARGS[2]: '[no table]'"
```

## em.arr.clear

Функция для удаления из массива всех элементов с указанным значением.

- `$0` - - название массива.
`$1` - значение, которое хотим удалить из массива.

**_Результат работы функции:_**

**_Заготовленный массив:_**

```qsp
mass[0]=1  
mass[1]=2  
mass[2]=3  
mass[3]=1  
mass[4]=2  
mass[5]=3  
mass[6]=1  
mass[7]=2
```

**_Удаляем все двойки:_**

```qsp
@em.arr.clear('mass',2)  
  
mass[0]=1  
mass[1]=3  
mass[2]=1  
mass[3]=3  
mass[4]=1
```

## em.arr.concatenate

Объединяет в общий массив кортежей значения из двух и более массивов.

- `$0` - - название массива, в который нужно объединить остальные (только с префиксом '%').
``$args[`1 ... 18`]`` - названия массивов, значения из которых нужно объединить в массив кортежей. Тип извлекаемых из массивов значений определяется по префиксу типа.

**_Результат работы функции:_**

**_Заготовленные массивы, вызов функции и цикл для проверки:_**

```qsp
old_mass[0]=967  
old_mass[1]=629  
old_mass[2]=541  
old_mass[3]=290  
old_mass[4]=852  
old_mass[5]=334  
old_mass[6]=318  
old_mass[7]=529  
  
$mass[0]='88ff88'  
$mass[1]='ff00ff'  
$mass[2]='0ff0f8'  
$mass[3]='ffffff'  
$mass[4]='8888ff'  
$mass[5]='fff8f8'  
  
$arr_mass[0]='голова'  
$arr_mass[1]='плечи'  
$arr_mass[2]='грудь'  
$arr_mass[3]='живот'  
$arr_mass[4]='бёдра'  
$arr_mass[5]='колени'  
$arr_mass[6]='икры'  
$arr_mass[7]='ступни'  
  
@em.arr.concatenate('%em_result', 'old_mass', '$mass', '$arr_mass')  
  
loop local i,size=0,arrsize('%em_result') while i<size step i+=1:  
   *pl "%em_result[<<i>>]=<<%em_result[i]>>"  
end
```

**_На экран выведется:_**

```qsp
%em_result[0]=[967, '88ff88', 'голова']  
%em_result[1]=[629, 'ff00ff', 'плечи']  
%em_result[2]=[541, '0ff0f8', 'грудь']  
%em_result[3]=[290, 'ffffff', 'живот']  
%em_result[4]=[852, '8888ff', 'бёдра']  
%em_result[5]=[334, 'fff8f8', 'колени']  
%em_result[6]=[318, ?, 'икры']  
%em_result[7]=[529, ?, 'ступни']
```


## em.arr.attach

Объединяет в общий массив кортежей значения из двух и более массивов.

- `$0` - - название массива, в который нужно объединить остальные (только с префиксом '%').
``$args[`1 ... 18`]`` - названия массивов, значения из которых нужно объединить в массив кортежей. Тип извлекаемых из массивов значений определяется по префиксу типа.

**_Результат работы функции:_**

**_Заготовленные массивы, вызов функции и цикл для проверки:_**

```qsp
old_mass[0]=967  
old_mass[1]=629  
old_mass[2]=541  
old_mass[3]=290  
old_mass[4]=852  
old_mass[5]=334  
old_mass[6]=318  
old_mass[7]=529  
  
$mass[0]='88ff88'  
$mass[1]='ff00ff'  
$mass[2]='0ff0f8'  
$mass[3]='ffffff'  
$mass[4]='8888ff'  
$mass[5]='fff8f8'  
  
$arr_mass[0]='голова'  
$arr_mass[1]='плечи'  
$arr_mass[2]='грудь'  
$arr_mass[3]='живот'  
$arr_mass[4]='бёдра'  
$arr_mass[5]='колени'  
$arr_mass[6]='икры'  
$arr_mass[7]='ступни'  
  
@em.arr.concatenate('%em_result', 'old_mass', '$mass', '$arr_mass')  
  
loop local i,size=0,arrsize('%em_result') while i<size step i+=1:  
   *pl "%em_result[<<i>>]=<<%em_result[i]>>"  
end
```

**_На экран выведется:_**

```qsp
%em_result[0]=[967, '88ff88', 'голова']  
%em_result[1]=[629, 'ff00ff', 'плечи']  
%em_result[2]=[541, '0ff0f8', 'грудь']  
%em_result[3]=[290, 'ffffff', 'живот']  
%em_result[4]=[852, '8888ff', 'бёдра']  
%em_result[5]=[334, 'fff8f8', 'колени']  
%em_result[6]=[318, ?, 'икры']  
%em_result[7]=[529, ?, 'ступни']
```

