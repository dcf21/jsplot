<?php

// tutorial_example.php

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

$php_path = realpath(dirname(__FILE__)) . "/../../php";
require_once $php_path . "/imports.php";

/**
 * Display a worked example in a tutorial: show its Javascript source code, followed by the output of running it.
 * @param string $element_id - The id of the HTML element that the example renders into
 * @param string $javascript - The Javascript source code of the example. It is run once the page has loaded.
 */
function tutorial_example($element_id, $javascript)
{
    ?>

    <pre class="tutorial_code"><?php echo htmlspecialchars($javascript); ?></pre>
    <div id="<?php echo $element_id; ?>" style="max-width:800px; border: 1px solid #888; margin-bottom: 25px;"></div>
    <script type="text/javascript">
        $(function () {
            <?php echo $javascript; ?>

        });
    </script>

    <?php
}
