import { Box, Container, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Chapter } from "./Chapter";

export const AboutPage = () => {
  return (
    <Container maxWidth="sm" sx={{ pt: 8, pb: 10 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 6 }}>
        I am&hellip;
      </Typography>
      <article>
        <Chapter title="a husband">
          <Box
            component="img"
            src="/about/paul-and-vanessa.jpg"
            alt="Vanessa and me in sunglasses, taking a selfie on a drive"
            sx={{ display: `block`, width: `100%`, borderRadius: 2, mb: 3 }}
          />
          <p>
            Some people change the direction of your life. For me, that was Vanessa. Before long I found myself in a Brazilian wedding, speaking Portuguese, and finding the other half of me I didn&apos;t know was missing.
          </p>
          <p>
            Since then we&apos;ve built our life one address at a time: a high-rise in downtown Saint Louis, an apartment in Durham, our first little house in Raleigh, and now our home in the Rolesville countryside. Each move had its own boxes to carry and its own chapter to start, and she is the constant through them.
          </p>
          <p>
            She changed my life for the better. I&apos;ll always be grateful.
          </p>
        </Chapter>

        <Chapter title="a father">
          <Box
            component="img"
            src="/about/car-seats.jpg"
            alt="Buckling our three boys into their car seats, with a grin for the camera"
            sx={{ display: `block`, width: `100%`, borderRadius: 2, mb: 3 }}
          />
          <p>
            Then the house got louder. Daniel and Moses arrived together, and later their brother Thomas came along to make sure nobody got too comfortable.
          </p>
          <p>
            Bedtime stories are one of my favorite parts of being their dad. I used to do all the reading. Now they read to me, and I get to sit back and hear how far they&apos;ve come.
          </p>
          <p>
            We work on math and science together, but the real lesson is bigger than that. I want them to grow into the best versions of themselves, and to take with them everything I was lucky enough to learn along the way.
          </p>
        </Chapter>

        <Chapter title="a son">
          <Box
            component="img"
            src="/about/mom-and-me.jpg"
            alt="My mom and me, smiling in the living room"
            sx={{ display: `block`, width: `100%`, borderRadius: 2, mb: 3 }}
          />
          <p>
            My mom was always the smartest person I knew, and she was always trying her hand at new things.
            She&apos;s a great musician, and I play guitar, so you could say I get that part from her. She always
            believed in me, and my curiosity and my drive to be better come from her too.
          </p>
          <p>
            Every year on our birthdays, my sister&apos;s and mine, she&apos;d get us out of school and take us out to
            eat. I think that&apos;s where my love for food came from.
          </p>
          <p>
            Those lunches planted a seed that sprouted in my 20s, when it hit me that making food is a noble thing: an
            art that has to be destroyed to be truly enjoyed. I&apos;ve worked at getting good at it ever since, and
            smoking meats is a favorite.
          </p>
        </Chapter>

        <Chapter title="a man">
          <Box
            component="img"
            src="/about/dad-and-me-at-the-track.jpg"
            alt="My dad and me in the stands at Richmond International Raceway"
            sx={{ display: `block`, width: `100%`, borderRadius: 2, mb: 3 }}
          />
          <p>
            Every family has someone you call when something breaks. In ours, it has always been my dad. He was a tool and die maker, a trade where close enough isn&apos;t, and he gave 44 years to the same shop.
          </p>
          <p>
            For a while I worked there too, and I&apos;d stop by his workbench on my way to lunch. We&apos;d talk, and
            I&apos;d see him at work among his friends, a side of your dad you don&apos;t usually get to see. It was so
            cool, and I&apos;m glad for that part of my life.
          </p>
          <p>
            What I&apos;ve taken from him goes well beyond fixing things. A lot of it comes down to common sense, or as
            he&apos;d say it, &quot;Don&apos;t be stupid.&quot; He wasn&apos;t talking about my grades. He wanted me to make good life decisions, and that has always
            served me well.
          </p>
        </Chapter>

        <Chapter title="a software engineer">
          <p>
            I wasn&apos;t sure the shop was the right long-term fit for me, and my lifelong good buddy John said,
            &quot;You might like this software stuff.&quot; He pointed me to some free online courses, and one day he
            told me a free bootcamp was starting classes in Saint Louis and offered me a rent-free place to stay.
            That led to a junior contract gig at his company. Some doors you find yourself, and some a friend holds
            open. I&apos;m forever grateful for John.
          </p>
          <p>
            On that first gig, I pair programmed every day for months with a guy who pounded clean code, test-driven
            development and best practices into me. My path has since taken me through Amazon, where I dabbled in
            TypeScript, to Toast, where I&apos;m a senior software engineer.
          </p>
          <p>
            These days I mostly write Kotlin, I have an eye for architecture, and I try to leave systems the next
            person can follow. It spills into the evenings too, with a little homelab and engineering books.
          </p>
        </Chapter>

        <Chapter title="a chip off the old block">
          <p>
            I&apos;m not great at woodworking yet, but I plan to pursue it. I want to get good enough to make
            beautiful things for my family, things that last generations, things that folks will remember after
            I&apos;m gone. My grandfather was known for his woodworking, and many of the
            pieces he made are still in use today, so you could say it&apos;s in my grain. You can see some of my own
            early cuts on the{" "}
            <Link component={RouterLink} to="/workshop" color="secondary">
              workshop page
            </Link>
            .
          </p>
        </Chapter>
      </article>
    </Container>
  );
};
