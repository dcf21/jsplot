<?php

// about.php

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

require "php/imports.php";

$pageInfo = [
    "pageTitle" => "About JSPlot",
    "pageDescription" => "JSPlot",
    "activeTab" => "about",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

?>

    <div class="large_text">
        <p>
            <b>JSPlot</b> is an open-source Javascript graph-plotting and vector-graphics library, designed for
            embedding scientific charts in websites. It is licensed under the Gnu General Public License (GPL v3), and
            can be
            <a href="download.php">downloaded from GitHub</a>.
        </p>
        <p>
            It was developed by
            <a href="https://dcford.org.uk/">Dominic Ford</a>,
            with the aim of making it possible to embed scientifically-accurate charts in websites, in a style similar
            to that used by most scientific journals.
        </p>
        <p>
            It is also designed to make it easy to make interactive plots, where the user can change the axis ranges
            with intuitive scroll and zoom operations.
        </p>
        <p>
            JSPlot can render charts onto HTML5 canvas objects, to PNG files, or to SVG files.
        </p>


        <p class="widetitle" id="dcf21">Dominic Ford</p>

        <div class="framebox">
            <img src="<?php echo $const->server; ?>img/dcf.jpg" width="200" alt="Dominic Ford"/>
        </div>

        <p>

            I am a Senior Research Associate at the <a href="https://www.ast.cam.ac.uk">Institute of Astronomy</a>,
            Cambridge UK, working as a software engineer on the European Space Agency's
            <a href="https://sci.esa.int/web/plato/">PLATO</a> mission. I am responsible for developing
            PLATO's exoplanet search pipeline (EAS), which will become operational when the spacecraft launches
            in 2026-7.

        </p>
        <p>

            I previously led the development of the data-analysis pipeline for
            <a href="https://www.4most.eu">4MOST</a>'s spectroscopic surveys of the Milky Way in Sofia Feltzing's
            group at <a href="https://www.astro.lu.se/">Lund Observatory</a>,
            Sweden (2017&ndash;2019). 4MOST will observe the spectra of tens of thousands of astronomical targets every
            night, generating a volume of data that poses unique challenges. Machine-learning techniques are likely
            to offer the only affordable way to analyse such a large dataset, but the results require careful
            interpretation.

        </p>
        <p>

            In my spare time, I work on many science communication and amateur astronomy projects.
            In 2022, I was awarded the British Astronomical Association's
            <a href="https://britastro.org/home/about-us/awards">Horace Dall Medal</a>
            for the development of software systems to benefit amateur astronomers.

        </p>

        <h5>Books</h5>

        <p>
            Below are a selection of books I have authored or co-authored. Click on the covers for more details:
        </p>

        <div class="book_index">
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/night-sky-almanac-2027-a-stargazers-guide-radmila-topalovicdominic-ford?variant=55884181635451">
                    <img src="https://dcford.org.uk/images/book_2027_almanac.jpg" alt="Night Sky Almanac, 2027"/>
                </a>
                <p>Night Sky Almanac, 2027</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2027-guide-to-the-night-sky-a-month-by-month-guide-to-exploring-the-skies-above-britain-and-ireland-radmila-topalovicdominic-ford?variant=55812537221499">
                    <img src="https://dcford.org.uk/images/book_2027_uk.jpg" alt="Night Sky Guide (UK), 2027"/>
                </a>
                <p>Night Sky Guide (UK), 2027</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2027-guide-to-the-night-sky-a-month-by-month-guide-to-exploring-the-skies-above-north-america-radmila-topalovicdominic-ford?variant=55812537254267">
                    <img src="https://dcford.org.uk/images/book_2027_us.jpg" alt="Night Sky Guide (US), 2027"/>
                </a>
                <p>Night Sky Guide (US), 2027</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2027-guide-to-the-night-sky-southern-hemisphere-a-month-by-month-guide-to-exploring-the-skies-above-australia-new-zealand-and-south-africa-radmila-topalovicdominic-ford?variant=55812537188731">
                    <img src="https://dcford.org.uk/images/book_2027_sh.jpg" alt="Night Sky Guide (South), 2027"/>
                </a>
                <p>Night Sky Guide (South), 2027</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/night-sky-almanac-2026-a-stargazers-guide-radmila-topalovicdominic-ford?variant=53510396412283">
                    <img src="https://dcford.org.uk/images/book_2026_almanac.jpg" alt="Night Sky Almanac, 2026"/>
                </a>
                <p>Night Sky Almanac, 2026</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2026-guide-to-the-night-sky-a-month-by-month-guide-to-exploring-the-skies-above-britain-and-ireland-radmila-topalovicdominic-ford?variant=53482709025147">
                    <img src="https://dcford.org.uk/images/book_2026_uk.jpg" alt="Night Sky Guide (UK), 2026"/>
                </a>
                <p>Night Sky Guide (UK), 2026</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2026-guide-to-the-night-sky-a-month-by-month-guide-to-exploring-the-skies-above-north-america-radmila-topalovicdominic-ford?variant=53482709057915">
                    <img src="https://dcford.org.uk/images/book_2026_us.jpg" alt="Night Sky Guide (US), 2026"/>
                </a>
                <p>Night Sky Guide (US), 2026</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://harpercollins.co.uk/products/2026-guide-to-the-night-sky-southern-hemisphere-a-month-by-month-guide-to-exploring-the-skies-above-australia-new-zealand-and-south-africa-radmila-topalovicdominic-ford-1?variant=53510393004411">
                    <img src="https://dcford.org.uk/images/book_2026_sh.jpg" alt="Night Sky Guide (South), 2026"/>
                </a>
                <p>Night Sky Guide (South), 2026</p>
            </div>
            <div class="book_item">
                <a target="_blank"
                   href="https://www.abebooks.co.uk/9781493906284/Observers-Guide-Planetary-Motion-Explaining-1493906283/plp">
                    <img src="https://dcford.org.uk/images/book_2014.jpg"
                         alt="Observer's Guide to Planetary Motion, 2014"/>
                </a>
                <p>Observer's Guide to Planetary Motion, 2014</p>
            </div>
        </div>
        <div style="clear: both;"></div>

        <h5>Amateur astronomy projects</h5>

        <ul style="margin:30px 20px">
            <li>
                <b>
                    <a href="https://in-the-sky.org">
                        In-The-Sky.org
                    </a>
                </b>
                &ndash;
                A guide to what's visible in the night sky, customised to wherever you live on Earth. The site has
                grown to include an extensive searchable catalogue of astronomical events spanning the years
                1950 to 2300, as well as a planetarium and charts/tables for individual objects.
            </li>
            <li>
                <p>
                    <b>
                        <a href="https://britastro.org/observations/?library=0&sort_order=0">
                            Astrophotography archive
                        </a>
                    </b>
                    &ndash;
                    A searchable online database of amateur astronomical images, developed in collaboration with the
                    British Astronomical Association.
                </p>
                <p>
                    As of March 2025, the archive contains over 85,000 images, searchable by object, object
                    type, date, etc. The BAA's archives go back many decades and we are working to digitise many of
                    the older images and glass plates, with the aim of documenting how amateur astronomy has
                    changed through the 20th century.
                </p>
                <p>
                    In addition to the BAA's archive, I also maintain a much smaller
                    <a href="https://images.dcford.org.uk">personal archive</a> of my own astrophotography.
                </p>
            </li>
            <li>
                <p>
                    <b>
                        <a href="https://pigazing.dcford.org.uk">
                            Pi Gazing
                        </a>
                    </b>
                    &ndash;
                    A fun project to create a network of motion-sensitive cameras which record shooting stars,
                    satellites, aircraft, and anything else in the sky that moves. When the same object is spotted
                    simultaneously from multiple observing sites, its three-dimensional trajectory can
                    be triangulated.
                </p>
                <p>
                    I use off-the-shelf security cameras, with Raspberry Pi computers housed in the camera enclosures
                    to do real-time analysis on the images. Each observatory is highly autonomous, using
                    <a href="http://astrometry.net">astrometry.net</a> to precisely determine the sky area that each
                    camera is pointing at, and a GPS receiver to determine the camera's location.
                </p>
                <p>
                    This project ran from 2014&ndash;2016 in collaboration with Cambridge Science Centre under its
                    former name of MeteorPi. Between 2020&ndash;2022, the project observed again under its new name
                    of Pi Gazing. The code is all freely available on
                    <a href="https://github.com/dcf21/pi-gazing">GitHub</a>.
                </p>
            </li>
        </ul>

        <h5>Other web-development projects</h5>

        <p>
            A more complete archive of my amateur software-development projects can be found on
            <a href="https://github.com/dcf21/">GitHub</a>.
        </p>

        <ul>
            <li>
                <b>
                    <a href="https://sciencedemos.org.uk">
                        ScienceDemos.org.uk
                    </a>
                </b>
                &ndash;
                A collection of fun interactive online science demos, implemented in Javascript.
            </li>
            <li>
                <b>
                    <a href="https://jsplot.dcford.org.uk">
                        JSPlot
                    </a>
                </b>
                &ndash;
                An open-source Javascript graph-plotting and vector-graphics library, designed for
                embedding scientific charts in websites. I use this library extensively throughout the websites
                I maintain.
            </li>
            <li>
                <p>
                    <b>
                        <a href="https://hilltopviews.org.uk">
                            HillTopViews.org.uk
                        </a>
                    </b>
                    &ndash;
                    A three-dimensional interactive terrain map of the
                    <a href="https://hilltopviews.org.uk">Earth</a>
                    and
                    <a href="https://moon.in-the-sky.org/">Moon</a>.
                    The Earth maps are based on altitude data collected by NASA's
                    Shuttle Radar Topography Mission (SRTM) in 2000, combined with additional open-source data from
                    Open Street Map. The Moon maps are based on a
                    <a href="https://astrogeology.usgs.gov/search/details/Moon/LRO/LOLA/Lunar_LRO_LOLA_Global_LDEM_118m_Mar2014/cub">
                        digital elevation model
                    </a>
                    (DEM) from the Lunar Orbiter Laser Altimeter (LOLA; Smith et al., 2010), an
                    instrument on the NASA Lunar Reconnaissance Orbiter (LRO) spacecraft (Tooley et al., 2010).
                </p>
                <p>
                    In both cases, the data is displayed using a custom-built three-dimensional Javascript
                    rendering engine.
                </p>
            </li>
            <li>
                <b>
                    <a href="https://files.dcford.org.uk">
                        Retrocomputing archive
                    </a>
                </b>
                &ndash;
                In the 1980s and 1990s, I learnt to program using 8-bit Acorn and Commodore computers. Here you can
                find a preserved archive of files recovered from cassette tapes and floppy disks from that era.
            </li>
            <li>
                <b>
                    <a href="https://photos.dcford.org.uk">
                        Dominic's photos
                    </a>
                </b>
                &ndash;
                When I'm not doing other things, I dabble in amateur photography. You can find some of my
                photos here.
            </li>
            <li>
                <b>
                    <a href="https://nork.dcford.org.uk">
                        Family photos
                    </a>
                </b>
                &ndash;
                An archive of around 5,000 old family photos, going back to the 1950s (password protected).
            </li>
        </ul>

        <h5>Older projects</h5>

        <ul style="margin:30px 20px">
            <li>
                <b>
                    <a href="http://www.amazon.co.uk/Observers-Guide-Planetary-Motion-Explaining/dp/1493906283/">
                        The Observer's Guide to Planetary Motion
                    </a>
                </b>
                &ndash;
                My book, which describes much of the science behind how In-The-Sky.org does its calculations.
            </li>
            <li>
                <b>
                    <a href="http://www.pyxplot.org.uk">
                        Pyxplot
                    </a>
                </b>
                &ndash;
                A graphing and vector graphics package which I wrote in 2008&ndash;2012.
            </li>
            <li>
                <b>
                    <a href="https://in-the-sky.org/software.php">
                        GrepNova
                    </a>
                </b>
                &ndash;
                An automated image-comparison tool which I wrote in 2005 for amateur astronomers who hunt for supernova.
                This tool was used by Tom Boles, who currently holds the world record for the largest number of
                supernovae discovered by any single individual.
            </li>
            <li>
                <b>
                    Naked Astronomy
                </b>
                &ndash;
                Between 2012 and 2014 I worked for the Naked Scientists in Cambridge, where I produced the
                monthly STFC-funded podcast <i>Naked Astronomy</i>. I also spent one day a week in the newsroom of
                BBC Radio Cambridgeshire, acting as a science advisor.
            </li>
            <li>
                <b>
                    Square Kilometre Array
                </b>
                &ndash;
                Between 2007 and 2012, I worked at the Cavendish Laboratory, Cambridge, on feasibility studies for the
                use of Graphics Processing Units (GPUs) to build a correlator for the SKA.
            </li>
            <li>
                <b>
                    PhD Thesis
                </b>
                &ndash;
                I was awarded my PhD from the University of Cambridge in 2008, where my supervisor was Prof Paul
                Alexander. I built a model of the infrared spectra of dusty star-forming galaxies,
                which were being observed in large numbers at that time by
                <a href="https://en.wikipedia.org/wiki/Spitzer_Space_Telescope">Spitzer</a>.
            </li>
        </ul>

        <h5>Ancient projects</h5>

        <p>
            In the 1990s I was the kind of geeky teenager who sat in my bedroom writing
            computer games for my Acorn Electron. I even got a couple of them published. Though the reviewers spotted,
            quite correctly, that I wasn't very good at making up story lines.
        </p>

        <ul>
            <li>
                <b>Shipwrecked</b>
                &ndash;
                Published
                <a href="http://www.acornelectron.co.uk/eug/cats/eug30.html">here</a> (1996)
                and reviewed in detail
                <a href="http://8bs.com/elecgame/shipwrecked.htm">here</a>.
                In the unlikely event you want to try and complete it, you may find this
                <a href="http://www.acornelectron.co.uk/eug/sols/eug/Shipwrecked_000.html">solution</a>
                useful. It even got ported to the
                <a href="http://www.gamebase64.com/game.php?id=16601&amp;d=45">Commodore 64</a> and
                some YouTubers have recently made some
                <a href="https://www.youtube.com/watch?v=SvJDpdhnZpQ">videos</a> about it (!!).
            </li>
            <li>
                <b>Jupiter III</b>
                &ndash;
                The sequel to Shipwrecked, published
                <a href="http://www.acornelectron.co.uk/eug/cats/eug35.html">here</a> (1996)
                and reviewed in detail
                <a href="http://8bs.com/elecgame/shipwrecked_2.htm">here</a>.
                This was my first attempt at high-speed scrolling graphics.
                In the unlikely event you want to try and complete it, you may find this
                <a href="http://acornelectron.co.uk/eug/sols/eug/Shipwrecked_2_Jupiter_3_000.html">solution</a>
                useful.
            </li>
        </ul>
    </div>

<?php
$pageTemplate->footer($pageInfo);
