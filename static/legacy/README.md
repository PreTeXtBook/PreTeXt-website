Stylesheets and scripts of MathBook XML
=======================================

Books built with MathBook XML (the earlier name of PreTeXt), or with
PreTeXt before February 2019, load their CSS and JavaScript from
aimath.org, the web site of the American Institute of Mathematics (AIM).
aimath.org no longer serves these files.  AIM's web server redirects the
addresses below to this folder, so the books keep their CSS, knowls and
navigation.

| Address in the books                                    | File in this folder         |
|---------------------------------------------------------|-----------------------------|
| https://aimath.org/mathbook/stylesheets/mathbook-N.css  | stylesheets/mathbook-N.css  |
| https://aimath.org/mathbook/mathbook-add-on.css         | mathbook-add-on.css         |
| https://aimath.org/mathbook/mathbook-add-on2.css        | mathbook-add-on2.css        |
| https://aimath.org/mathbook/mathjaxknowl.js             | mathjaxknowl.js             |
| https://aimath.org/mathbook/js/Mathbook.js              | js/Mathbook.js              |
| https://aimath.org/mathbook/js/lib/jquery.espy.min.js   | js/lib/jquery.espy.min.js   |
| https://aimath.org/mathbook/js/lib/jquery.sticky.js     | js/lib/jquery.sticky.js     |
| https://aimath.org/knowl.js                             | knowl.js                    |
| https://aimath.org/knowlstyle.css                       | knowlstyle.css              |

Books on other web sites use the files in this folder.  Do not remove or
change the files.  A book rebuilt with a current version of PreTeXt no
longer needs them.

Where the files came from
-------------------------

* The stylesheets, mathjaxknowl.js and the other files added in October
  2026.  Compared with the Internet Archive's copies of aimath.org,
  mathbook-1.css, mathbook-3.css, mathbook-4.css, mathbook-add-on2.css
  and mathjaxknowl.js are identical to the last versions aimath.org
  served.  mathbook-add-on.css is aimath.org's version of May 2019 with
  rules for the pretext-content class added at the end.  The Internet
  Archive has no copy of mathbook-6.css later than December 2017, and
  that copy differs from the copy here.
* knowl.js, knowlstyle.css, js/Mathbook.js, js/lib/jquery.espy.min.js
  and js/lib/jquery.sticky.js, added in December 2026: the last versions
  aimath.org served (until October 2026), from the Internet Archive.
  knowl.js holds jQuery 3.3.1 followed by the knowl script.
  - https://web.archive.org/web/20260914221935/https://aimath.org/knowl.js
  - https://web.archive.org/web/20261013183504/https://aimath.org/knowlstyle.css
  - https://web.archive.org/web/20260928210210/https://aimath.org/mathbook/js/Mathbook.js
  - https://web.archive.org/web/20260823150426/https://aimath.org/mathbook/js/lib/jquery.espy.min.js
  - https://web.archive.org/web/20260823150426/https://aimath.org/mathbook/js/lib/jquery.sticky.js
