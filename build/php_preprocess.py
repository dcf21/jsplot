# -*- coding: utf-8 -*-
# php_preprocess.py

# -------------------------------------------------
# Copyright 2020-2025 Dominic Ford.

# This file is part of JSPlot.

# JSPlot is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# JSPlot is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with JSPlot.  If not, see <http://www.gnu.org/licenses/>.
# -------------------------------------------------

import os
import logging
import shutil


def php_preprocess(filename: str, in_file: str, out_file: str) -> None:
    """
    Hook to apply pre-processing to PHP files when they are copied from the source code directory to the live
    webspace.

    :param filename:
        The filename (excluding path) of the source PHP file
    :param in_file:
        The filename (including path) to the source PHP file
    :param out_file:
        The filename (including path) of the target directory where the live webspace sits
    :return:
        None
    """

    logging.info("Working on file <{}>".format(filename))
    shutil.copyfile(in_file, out_file)

    # Make PHP files executable
    os.system("chmod 755 {}".format(out_file))
