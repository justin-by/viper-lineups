# Viper Lineups

Live Site: https://viper-lineups.onrender.com

Viper Lineups is a web application that presents tested and effective lineups for anyone to use. This website features lineups for all the current maps in the game Valorant, displaying both videos and reference images to make the process of learning a lineup extremely quick. 

<br>

## Lineups Page

Upon selecting a map, the user is brought to a page where lineups associated with that chosen map are displayed. Videos created for each lineup were uploaded onto a YouTube channel and are individually displayed on each page. The right side displays two zoomed images, the first instructing where to stand and the second referencing where to aim. 

<br>

![Viper Lineups Page](https://github.com/justin-by/viper-lineups/blob/14373fe08c6c36d570291f009cf833e6b60e2b99/src/images/viper.gif)

<br>

## Layout and Animation

The site adjusts to any screen from phones to large monitors. On a phone, the maps move into a menu, the lineup list becomes a row that scrolls sideways, and tapping a reference image opens it full screen.

The home page shows a clip of each of Viper's abilities, and a clip only plays while it is on screen. Titles, cards and images slide in on scroll, using small components written for this site (`slidetext`, `reveal` and `particles` in `src/components`).

The Animations switch in the menu turns motion on or off and remembers the choice. It starts off for anyone whose device is set to reduce motion.

Lineups are stored in `src/data/maps.ts`. Adding a map there also adds its page, menu link and home page card.

<br>

## Running it Locally

This project needs Node 16.

```bash
npm install --legacy-peer-deps
npm start
```

<br>

## So what are lineups?
In simple terms, lineups allow a player to use abilities on enemies without being detected. Lineups are used and created by using the environment to place lineups consistently. This grants characters like Viper the ability to control and protect a site from a safe location. This is a powerful strategy in the game that allows Viper to do a lot while risking very little.

<br>

### Message and Future Plans

Although being a fairly simple website, this project was super meaningful for me to develop. Right before I started my journey as a software engineer, Valorant was released. I remember spending the night opening a google doc, listing down all of the lineups I could research and find for my favorite agent, Viper. After developing a couple of projects I realized that this would be the perfect opportunity to develop a website displaying what I wanted to portray several months ago. Not only was this a fun and exciting passion project of mine, but this solves a problem many others and I encounter. It can be difficult to learn and remember lineups for any character, especially during a match. Many resources online, majorly being YouTube videos, tend to have longer instructions. I wanted to create something that represented a quick and simple portfolio of my favorite lineups that anyone could quickly visit to learn.

I plan to continue working on this website in the future. As I continue playing, I'll probably discover additional lineups or ideas to implement.
- Page introducing what lineups are
- Additional / reworking lineups
- Include lineups that aren't strictly for post plants / Defending side
- Page including tips for playing post plant

<br>
Thank you for reading!


### Credits
Design inspired by [Brandon Joe](https://brandonjoe.com/) and [Valorant's official website](https://playvalorant.com/en-us/).
<br>
Images used from [Dmitry Kiiash](https://dribbble.com/UnEpicKid) and [Valorant's Wiki page](https://valorant.fandom.com/wiki/VALORANT_Wiki).
<br>
Ability videos from [Viper's official page](https://playvalorant.com/en-us/agents/viper/). This is a fan project and isn't made or endorsed by Riot Games.
