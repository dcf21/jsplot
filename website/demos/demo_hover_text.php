<?php

// demo_hover_text.php

// -------------------------------------------------
// Copyright 2020-2026 Dominic Ford.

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
    "pageTitle" => "A graph with hover tooltips",
    "pageDescription" => "JSPlot - A graph with hover tooltips",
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
        This example demonstrates how data points can display tooltips when the user hovers the mouse over them, and
        link to other pages when the user double-clicks on them. On a touch screen, tap on a point to see its tooltip, or
        double-tap to follow its link.
    </p>
    <p>
        The graph is a Hertzsprung&ndash;Russell diagram of some well-known stars, comparing their colors with how
        bright they really are. The bluest stars are on the left, and the brightest are at the top. Hover over a
        star to find out its name, and double-click on it to visit its Wikipedia page.
    </p>
    <p>
        The tooltips are set by the <span class="code">hoverText</span> option of the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a>
        class, and the links by its <span class="code">doubleClickAction</span> option. Either can be a list with one
        entry for each data point, as the links are here, or a function which is called when it is needed, as the
        tooltips are here. For more information, see the
        <a href="<?php echo $const->server; ?>doc/documentation02.php#hover_text">tutorial</a>.
    </p>

    <div id="demo_graph">
        <!-- HTML code -->
        <div id="graph_hover_text" style="max-width:1024px; border: 1px solid #888;"></div>

        <!-- Javascript code -->
        <script type="text/javascript">
            $(function () {
                // Display source code for this page
                $("#source_code").text($("#demo_graph").html());

                // Data from the Hipparcos catalogue. The columns are:
                // Name; color index (B-V); absolute magnitude; distance (light years); name of Wikipedia page
                var main_sequence = [
                    ["Spica", -0.23, -3.4, 250, "Spica"],
                    ["Achernar", -0.16, -2.7, 139, "Achernar"],
                    ["Regulus", -0.09, -0.6, 79.3, "Regulus"],
                    ["Vega", 0.00, 0.6, 25.0, "Vega"],
                    ["Sirius", 0.01, 1.5, 8.60, "Sirius"],
                    ["Fomalhaut", 0.14, 1.7, 25.1, "Fomalhaut"],
                    ["Altair", 0.22, 2.2, 16.7, "Altair"],
                    ["Procyon", 0.43, 2.7, 11.5, "Procyon"],
                    ["Alpha Centauri A", 0.71, 4.4, 4.32, "Alpha_Centauri"],
                    ["Tau Ceti", 0.73, 5.7, 11.9, "Tau_Ceti"],
                    ["Epsilon Eridani", 0.88, 6.2, 10.5, "Epsilon_Eridani"],
                    ["Epsilon Indi", 1.06, 6.9, 11.8, "Epsilon_Indi"],
                    ["61 Cygni A", 1.07, 7.5, 11.4, "61_Cygni"],
                    ["Lacaille 8760", 1.40, 8.7, 12.9, "Lacaille_8760"],
                    ["Lacaille 9352", 1.48, 9.8, 10.7, "Lacaille_9352"],
                    ["Lalande 21185", 1.50, 10.5, 8.31, "Lalande_21185"],
                    ["Barnard's Star", 1.57, 13.2, 5.95, "Barnard's_Star"],
                    ["Proxima Centauri", 1.81, 15.4, 4.23, "Proxima_Centauri"]
                ];

                var giants = [
                    ["Bellatrix", -0.22, -2.8, 252, "Bellatrix"],
                    ["Alnilam", -0.18, -7.2, 1980, "Alnilam"],
                    ["Rigel", -0.03, -6.9, 863, "Rigel"],
                    ["Deneb", 0.09, -6.9, 1410, "Deneb"],
                    ["Canopus", 0.16, -5.5, 309, "Canopus"],
                    ["Polaris", 0.64, -3.6, 433, "Polaris"],
                    ["Capella", 0.80, -0.5, 42.8, "Capella"],
                    ["Pollux", 0.99, 1.1, 33.8, "Pollux_(star)"],
                    ["Dubhe", 1.06, -1.1, 123, "Dubhe"],
                    ["Arcturus", 1.24, -0.3, 36.7, "Arcturus"],
                    ["Betelgeuse", 1.50, -5.5, 498, "Betelgeuse"],
                    ["Aldebaran", 1.54, -0.7, 66.6, "Aldebaran"],
                    ["Antares", 1.86, -5.1, 554, "Antares"]
                ];

                var white_dwarfs = [
                    ["Van Maanen 2", 0.55, 14.2, 13.9, "Van_Maanen_2"]
                ];

                /**
                 * create_data_set - Create a data set showing a list of stars, with hover texts and double-click actions
                 * @param title {string} - The title of the data set, to show in the graph's legend
                 * @param color {JSPlot_Color} - The color to use for these stars
                 * @param stars {Array} - The list of stars to display
                 * @returns {JSPlot_DataSet}
                 */
                var create_data_set = function (title, color, stars) {
                    return new JSPlot_DataSet(title, {
                        'plotStyle': 'points',
                        'pointType': 0,
                        'pointSize': 1.5,
                        'color': color,

                        // A function which returns the text to display when the user hovers over a star
                        'hoverText': function (dataPoint, index, dataSet) {
                            return stars[index][0] + " (" + dataSet.title.toLowerCase() + ")" +
                                "\nDistance: " + stars[index][3] + " light years" +
                                "\nAbsolute magnitude: " + dataPoint[1];
                        },

                        // A list of the web pages to visit when the user double-clicks on each star
                        'doubleClickAction': stars.map(function (star) {
                            return "https://en.wikipedia.org/wiki/" + star[4];
                        })
                    }, stars.map(function (star) {
                        return [star[1], star[2]];
                    }), null);
                };

                // Create canvas to put graph onto
                var canvas = new JSPlot_Canvas({
                    "graph_1": new JSPlot_Graph([
                        create_data_set("Main sequence", new JSPlot_Color(0.1, 0.4, 0.8, 1), main_sequence),
                        create_data_set("Giant or supergiant", new JSPlot_Color(0.85, 0.2, 0.1, 1), giants),
                        create_data_set("White dwarf", new JSPlot_Color(0.4, 0.4, 0.4, 1), white_dwarfs)
                    ], {
                        'key': true,
                        'keyPosition': 'below',
                        'aspect': 0.75,
                        'x1_axis': {
                            'label': 'Color index',
                            'min': -0.5, 'max': 2
                        },
                        'y1_axis': {
                            'label': 'Absolute magnitude',
                            'min': -10, 'max': 20,
                            'rangeReversed': true
                        }
                    })
                }, {});

                // Render plot
                canvas.renderToCanvas(
                    $("#graph_hover_text")[0]
                );
            });
        </script>
    </div>

    <h4>Source code for this page</h4>
    <pre id="source_code"></pre>

<?php
$pageTemplate->footer($pageInfo);
