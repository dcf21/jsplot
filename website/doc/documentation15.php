<?php

// documentation15.php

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
require_once $php_path . "/../doc/sections/api_jsplot_arrow.php";
require_once $php_path . "/../doc/sections/api_jsplot_circle.php";
require_once $php_path . "/../doc/sections/api_jsplot_ellipse.php";
require_once $php_path . "/../doc/sections/api_jsplot_rectangle.php";
require_once $php_path . "/../doc/sections/api_jsplot_text.php";
require_once $php_path . "/../doc/sections/api_jsplot_color.php";

$pageInfo = [
    "pageTitle" => "JSPlot API reference: Vector graphics objects",
    "pageDescription" => "JSPlot API reference: Vector graphics objects",
    "activeTab" => "documentation",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

$this_url = "doc/documentation15.php";
$sections = [
    ["JSPlot_Arrow", "JSPlot_Arrow"],
    ["JSPlot_Circle", "JSPlot_Circle"],
    ["JSPlot_Ellipse", "JSPlot_Ellipse"],
    ["JSPlot_Rectangle", "JSPlot_Rectangle"],
    ["JSPlot_Text", "JSPlot_Text"],
    ["JSPlot_Color", "JSPlot_Color"],
];
contents_panel($this_url, $sections);

echo "<hr />";

api_jsplot_arrow($this_url);
api_jsplot_circle($this_url);
api_jsplot_ellipse($this_url);
api_jsplot_rectangle($this_url);
api_jsplot_text($this_url);
api_jsplot_color($this_url);

$pageTemplate->footer($pageInfo);
