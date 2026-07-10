<?php
session_start();
$_SESSION['user'] = 'dev';
$arr = [1, 2, 3];
$filtered = array_map(fn($x) => $x * 3, $arr);
?>