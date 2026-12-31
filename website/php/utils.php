<?php

// imports.php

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

$php_path = realpath(dirname(__FILE__));

class utils
{
    public $path, $server;

    public function __construct()
    {
        $this->server = "/";

        // Path to PHP modules directory
        $this->path = realpath(dirname(__FILE__));
    }

    public static function link($this_url, $target, $text)
    {
        global $const;

        if ($target == $this_url) {
            echo "<span class='null_link'>{$text}</span>";
        } else {
            echo "<a href='{$const->server}{$target}'>{$text}</a>";
        }
    }
}

$utils = new utils();
