<?php

// tutorial_vector_graphics.php

// -------------------------------------------------
// Copyright 2020-2025 Dominic Ford.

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

function tutorial_vector_graphics($this_url)
{
    global $const;

    ?>

    <p>
        JSPlot supports some basic vector graphics objects, which can be added to the drawing canvas alongside
        charts. This page provides an API reference for the classes used to create vector graphics objects. See
        the API reference for the
        <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas">
            <span class="code">JSPlot_Canvas</span>
        </a>
        class for details of how to render these objects onto a drawing canvas.
    </p>
    <p>
        Also see
        <a href="<?php echo $const->server; ?>demos/demo_vector_graphics.php">
            this example
        </a>
        for a demonstration of these classes in use.
    </p>

    <?php
}
