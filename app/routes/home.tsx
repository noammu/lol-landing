import { ExternalLink, Swords, Users, MapPin, PlayCircle, Shield, Zap } from "lucide-react";
import { Button } from "~/components/ui/button/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card/card";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to the League</h1>
          <p className={styles.heroSubtitle}>
            Enter the battlefield where strategy meets skill. Join millions of players worldwide in the most popular competitive multiplayer game.
          </p>
          <div className={styles.heroActions}>
            <Button asChild size="lg" className={styles.primaryButton}>
              <a href="https://www.leagueoflegends.com/en-us/" target="_blank" rel="noopener noreferrer">
                <PlayCircle />
                Play Now
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className={styles.secondaryButton}>
              <a href="https://www.leagueoflegends.com/en-us/how-to-play/" target="_blank" rel="noopener noreferrer">
                Learn More
                <ExternalLink />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* What is League of Legends */}
      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>What is League of Legends?</h2>
          <p className={styles.sectionDescription}>
            League of Legends is a fast-paced, competitive online game that blends the speed and intensity of an RTS with RPG elements. 
            Two teams of powerful champions, each with unique designs and playstyles, battle head-to-head across multiple battlefields and game modes.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <Swords />
              </div>
              <h3 className={styles.featureTitle}>Strategic Combat</h3>
              <p className={styles.featureText}>
                Master your champion and work with your team to destroy the enemy Nexus in 5v5 tactical battles.
              </p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <Zap />
              </div>
              <h3 className={styles.featureTitle}>Constant Evolution</h3>
              <p className={styles.featureText}>
                Experience regular updates with new champions, balance changes, and seasonal events to keep gameplay fresh.
              </p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>
                <Users />
              </div>
              <h3 className={styles.featureTitle}>Global Community</h3>
              <p className={styles.featureText}>
                Join millions of players worldwide and compete in one of the largest esports ecosystems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Champions & Roles */}
      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Discover Champions & Roles</h2>
          <p className={styles.sectionDescription}>
            With over 160 champions, you'll find the perfect match for your playstyle. Each champion fills a specific role within a team composition.
          </p>
          <div className={styles.roles}>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Assassins</CardTitle>
                <CardDescription>Agile and deadly</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Swift champions that specialize in eliminating high-priority targets and escaping before the enemy can react.</p>
              </CardContent>
            </Card>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Mages</CardTitle>
                <CardDescription>Masters of magic</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Spell-slinging champions that deal devastating magic damage from range, controlling the battlefield with powerful abilities.</p>
              </CardContent>
            </Card>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Marksmen</CardTitle>
                <CardDescription>Ranged damage dealers</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Ranged champions focused on sustained physical damage output, becoming increasingly powerful as the game progresses.</p>
              </CardContent>
            </Card>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Tanks</CardTitle>
                <CardDescription>Frontline defenders</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Durable champions that absorb damage and protect their teammates, initiating fights and disrupting enemies.</p>
              </CardContent>
            </Card>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Supports</CardTitle>
                <CardDescription>Team enablers</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Champions that excel at protecting allies, providing vision, and setting up plays for their team to succeed.</p>
              </CardContent>
            </Card>
            <Card className={styles.roleCard}>
              <CardHeader>
                <CardTitle>Fighters</CardTitle>
                <CardDescription>Versatile warriors</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Well-rounded champions that balance offense and defense, excelling in extended duels and skirmishes.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Game Modes */}
      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Game Modes Explained</h2>
          <p className={styles.sectionDescription}>
            Choose your battlefield and test your skills across multiple game modes designed for different playstyles and time commitments.
          </p>
          <div className={styles.gameModes}>
            <Card className={styles.modeCard}>
              <CardHeader>
                <div className={styles.modeHeader}>
                  <MapPin className={styles.modeIcon} />
                  <CardTitle>Summoner's Rift</CardTitle>
                </div>
                <CardDescription>The classic 5v5 experience</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  The premier League of Legends game mode. Two teams of five face off on a three-lane map with jungle areas. 
                  Destroy turrets, slay epic monsters, and ultimately destroy the enemy Nexus to claim victory.
                </p>
                <div className={styles.modeDetails}>
                  <span>Duration: 25-45 minutes</span>
                  <span>Players: 5v5</span>
                </div>
              </CardContent>
            </Card>
            <Card className={styles.modeCard}>
              <CardHeader>
                <div className={styles.modeHeader}>
                  <Swords className={styles.modeIcon} />
                  <CardTitle>ARAM</CardTitle>
                </div>
                <CardDescription>All Random All Mid</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  A single-lane battle where champions are randomly assigned. Fast-paced team fighting from start to finish 
                  on the Howling Abyss bridge.
                </p>
                <div className={styles.modeDetails}>
                  <span>Duration: 15-25 minutes</span>
                  <span>Players: 5v5</span>
                </div>
              </CardContent>
            </Card>
            <Card className={styles.modeCard}>
              <CardHeader>
                <div className={styles.modeHeader}>
                  <Shield className={styles.modeIcon} />
                  <CardTitle>Arena</CardTitle>
                </div>
                <CardDescription>Intense 2v2v2v2 combat</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  A rotating game mode featuring 2v2 team battles in a compact arena. Adapt your strategy each round 
                  with unique augments and be the last team standing.
                </p>
                <div className={styles.modeDetails}>
                  <span>Duration: 10-20 minutes</span>
                  <span>Players: 2v2v2v2</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section className={styles.getStarted}>
        <div className={styles.getStartedContent}>
          <h2 className={styles.getStartedTitle}>Ready to Join the League?</h2>
          <p className={styles.getStartedText}>
            Download the game for free and start your journey. Whether you're a new player or returning veteran, 
            there's always something new to discover in League of Legends.
          </p>
          <div className={styles.getStartedActions}>
            <Button asChild size="lg" className={styles.primaryButton}>
              <a href="https://signup.leagueoflegends.com/en-us/signup/index" target="_blank" rel="noopener noreferrer">
                <PlayCircle />
                Create Free Account
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className={styles.secondaryButton}>
              <a href="https://www.leagueoflegends.com/" target="_blank" rel="noopener noreferrer">
                Visit Official Website
                <ExternalLink />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          LoL Nexus is an unofficial fan site. League of Legends and all related content are trademarks of Riot Games, Inc.
        </p>
        <div className={styles.footerLinks}>
          <a href="https://www.leagueoflegends.com/" target="_blank" rel="noopener noreferrer">
            Official Website
          </a>
          <a href="https://support-leagueoflegends.riotgames.com/" target="_blank" rel="noopener noreferrer">
            Support
          </a>
          <a href="https://www.riotgames.com/" target="_blank" rel="noopener noreferrer">
            Riot Games
          </a>
        </div>
      </footer>
    </div>
  );
}
