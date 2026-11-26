<?php
namespace Grav\Theme;

use Grav\Common\Theme;
use RocketTheme\Toolbox\Event\Event;

class DocTheme extends Learn2
{
    /**
     * Declares <jsesh-text> as an inline ("text level") element.
     *
     * Otherwise, a line starting with <jsesh-text> is processed as an HTML
     * block, and ParsedownExtra silently drops everything after the closing tag.
     */
    public function onMarkdownInitialized(Event $event)
    {
        $addElement = function () {
            $this->textLevelElements[] = 'jsesh-text';
        };
        // textLevelElements is protected: bind the closure to the parser.
        \Closure::bind($addElement, $event['markdown'], \Parsedown::class)();
    }
}
