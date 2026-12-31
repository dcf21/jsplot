<?php

// demo_logo.php

// -------------------------------------------------
// Copyright 2020-2027 Dominic Ford.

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

$pageInfo = [
    "pageTitle" => "The JSPlot logo",
    "pageDescription" => "JSPlot - The JSPlot logo",
    "fluid" => true,
    "activeTab" => "demos",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

?>

<p>
    This example demonstrates how the JSPlot logo in the top banner of this website was generated.
</p>
<p>
    The logo is essentially a wavey-line graph, but the axes have been removed by setting the
    <span class="code">visible</span> setting to <span class="code">false</span> for both the
    <span class="code">x1</span> and <span class="code">x2</span> axes within
    <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph"><span class="code">JSPlot_Graph</span></a> instance.
</p>
    <div id="demo_graph">
        <!-- HTML code -->
        <div id="logo_example"></div>

        <!-- Javascript code -->
        <script type="text/javascript">
            $(function () {
                // Display source code for this page
                $("#source_code").text($("#demo_graph").html());

                // Create canvas to put graph onto
                var canvas = new JSPlot_Canvas({
                    "graph_1": new JSPlot_Graph([
                        new JSPlot_FunctionEvaluator(
                            "logo", {
                                'color': new JSPlot_Color(0.5, 0.5, 0.5, 0.5),
                            },
                            [
                                function (x) {
                                    return Math.sin(
                                        1 / Math.hypot(x + 1.2, 0.1) + 1 / Math.hypot(x - 0.2, 0.15)
                                    );
                                }
                            ]).evaluate_linear_raster(-2, 3, 1000, true)
                    ], {
                        'gridAxes': [],
                        'aspect': 0.07,
                        'clip': false,
                        'x1_axis': {visible: false},
                        'y1_axis': {visible: false}
                    })
                }, {});

                // Render plot
                canvas.renderToCanvas(
                    $("#logo_example")[0]
                );
            });
        </script>
    </div>

    <h4>Source code for this page</h4>
    <pre id="source_code"></pre>

<?php
$pageTemplate->footer($pageInfo);
