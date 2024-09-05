<?php

// documentation11.php

// -------------------------------------------------
// Copyright 2020-2024 Dominic Ford.

// This file is part of JSPlot.

// JSPlot is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// JSPlot is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with JSPlot.  If not, see <http://www.gnu.org/licenses/>.
// -------------------------------------------------

$php_path = realpath(dirname(__FILE__)) . "/../php";
require_once $php_path . "/imports.php";
require_once $php_path . "/../doc/sections/contents.php";
require_once $php_path . "/../doc/sections/api_jsplot_graph.php";
require_once $php_path . "/../doc/sections/api_jsplot_dataset.php";
require_once $php_path . "/../doc/sections/api_jsplot_label_arrow.php";
require_once $php_path . "/../doc/sections/api_jsplot_label_text.php";

$pageInfo = [
    "pageTitle" => "JSPlot API reference: Plotting graphs",
    "pageDescription" => "JSPlot API reference: Plotting graphs",
    "activeTab" => "documentation",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

$this_url = "doc/documentation11.php";
$sections = [
    ["JSPlot_Graph", "JSPlot_Graph"],
    ["JSPlot_DataSet", "JSPlot_DataSet"],
    ["JSPlot_Label_Arrow", "JSPlot_Label_Arrow"],
    ["JSPlot_Label_Text", "JSPlot_Label_Text"],
];
contents_panel($this_url, $sections);

echo "<hr />";

api_jsplot_graph($this_url);
api_jsplot_dataset($this_url);
api_jsplot_label_arrow($this_url);
api_jsplot_label_text($this_url);

$pageTemplate->footer($pageInfo);
