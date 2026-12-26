import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_web/widgets/about_section.dart';
import 'package:flutter_web/widgets/projects_section.dart';
import 'package:flutter_web/widgets/experience_section.dart';
import 'package:flutter_web/widgets/contact_section.dart';
import 'package:flutter_web/widgets/projects_section.dart';

void main() {
  runApp(const PortfolioApp());
}

const Color kImageAccent = Color(0xFFC7A2A2);    // Muted, elegant gold/brass accent
const Color kPrimaryText = Color(0xFFFFFFFF);    // Pure White for high contrast
const Color kSecondaryText = Color(0xFFE0E0E0);  // Off-white for body text
const Color kBackgroundColor = Color(0xFF000000); 


const double kDesktopWidth = 1000;
const double kTabletWidth = 600;

class PortfolioApp extends StatelessWidget {
  const PortfolioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Nitha Parveen',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        scaffoldBackgroundColor: kBackgroundColor,
        primaryColor: kImageAccent, // Gold is the new accent
        brightness: Brightness.dark, // Ensure all default dark-mode colors are used

        // --- TYPOGRAPHY: SERIF HEADINGS, SANS-SERIF BODY ---
        textTheme: TextTheme(
          // Use Playfair Display (Serif) for main title and section headings
          displayLarge: GoogleFonts.playfairDisplay(
            fontSize: 64,
            fontWeight: FontWeight.bold,
            color: kPrimaryText, // White
          ),
          headlineMedium: GoogleFonts.playfairDisplay(
            fontSize: 32,
            fontWeight: FontWeight.w500,
            color: kImageAccent, // Gold accent for section titles
          ),
          // Use Poppins (clean Sans-Serif) for body text
          bodyLarge: GoogleFonts.poppins(
            fontSize: 16,
            color: kSecondaryText,
          ),
          bodyMedium: GoogleFonts.poppins(
            fontSize: 14,
            color: kSecondaryText,
          ),
        ),
        // Global button style
        textButtonTheme: TextButtonThemeData(
          style: TextButton.styleFrom(
            foregroundColor: kImageAccent,
            textStyle: GoogleFonts.poppins(fontSize: 14),
          ),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final ScrollController _scrollController = ScrollController();
  final GlobalKey aboutKey = GlobalKey();
  final GlobalKey projectsKey = GlobalKey();
  final GlobalKey experienceKey = GlobalKey();
  final GlobalKey contactKey = GlobalKey();

  void scrollTo(GlobalKey key) {
    final ctx = key.currentContext;
    if (ctx != null) {
      Scrollable.ensureVisible(
        ctx,
        duration: const Duration(milliseconds: 500),
        curve: Curves.easeInOut,
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;

    return Scaffold(
      // AppBar is now minimalist, like a top navigation bar
      appBar: PreferredSize(
        preferredSize: const Size.fromHeight(64),
        child: Container(
          color: kBackgroundColor,
          padding: EdgeInsets.symmetric(horizontal: isDesktop ? 120 : 24),
          child: AppBar(
            backgroundColor: kBackgroundColor,
            forceMaterialTransparency: true,
            elevation: 0,
            title: Image.asset("assets/images/glasses-svgrepo-com.png", height: 55,width: 55,color: Color(0xFFC7A2A2),),
            actions: isDesktop
                ? [
                    _NavButton(label: 'About', onTap: () => scrollTo(aboutKey)),
                    _NavButton(
                      label: 'Skills',
                      onTap: () => scrollTo(aboutKey),
                    ), // Changed to 'Skills'
                    _NavButton(
                      label: 'Experience',
                      onTap: () => scrollTo(experienceKey),
                    ),
                    _NavButton(label: 'Projects', onTap: () => scrollTo(projectsKey)),
                    _NavButton(
                      label: 'Contact',
                      onTap: () => scrollTo(contactKey),
                    ),
                    const SizedBox(width: 24),
                    // const _ThemeToggle(), // A subtle visual element
                  ]
                : null,
            automaticallyImplyLeading: !isDesktop,
          ),
        ),
      ),
      // Drawer logic remains for mobile responsiveness
      drawer: MediaQuery.of(context).size.width <= kDesktopWidth
          ? Drawer(
              child: ListView(
                padding: EdgeInsets.zero,
                children: [
                  DrawerHeader(
                    decoration: const BoxDecoration(color: kPrimaryText),
                    child: Text(
                      'Navigation',
                      style: Theme.of(
                        context,
                      ).textTheme.headlineMedium!.copyWith(color: kBackgroundColor),
                    ),
                  ),
                  ListTile(
                    title: const Text('About'),
                    onTap: () {
                      Navigator.of(context).pop();
                      scrollTo(aboutKey);
                    },
                  ),
                  ListTile(
                    title: const Text('Skills'),
                    onTap: () {
                      Navigator.of(context).pop();
                      scrollTo(aboutKey);
                    },
                  ),
                  ListTile(
                    title: const Text('Experience'),
                    onTap: () {
                      Navigator.of(context).pop();
                      scrollTo(experienceKey);
                    },
                  ),
                  ListTile(
                    title: const Text('Projects'),
                    onTap: () {
                      Navigator.of(context).pop();
                      scrollTo(projectsKey);
                    },
                  ),
                  ListTile(
                    title: const Text('Contact'),
                    onTap: () {
                      Navigator.of(context).pop();
                      scrollTo(contactKey);
                    },
                  ),
                ],
              ),
            )
          : null,
      body: Stack(
        children: [
          const GeometricBackground(), // New: Geometric background for elegance
          SingleChildScrollView(
            controller: _scrollController,
            child: Column(
              children: [
                const HeroSection(),
                SectionWrapper(key: aboutKey, child: const AboutSection()),
                SectionWrapper(key: projectsKey, child: const ProjectSection()),
                SectionWrapper(
                  key: experienceKey,
                  child: const ExperienceSection(),
                ),
                SectionWrapper(key: contactKey, child: const ContactSection()),
                const Footer(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// --- New Widgets for Elegant UI ---

class GeometricBackground extends StatelessWidget {
  const GeometricBackground({super.key});

  @override
  Widget build(BuildContext context) {
    // Placeholder for a complex geometric background effect
    // In a real project, this would be a CustomPaint or an image asset.
    return Container(
      color: kBackgroundColor,
      child: Center(
        child: Opacity(
          opacity: 0.1,
          child: Text(
            '</>',
            style: GoogleFonts.firaCode(fontSize: 400, color: kPrimaryText),
          ),
        ),
      ),
    );
  }
}

class _ThemeToggle extends StatelessWidget {
  const _ThemeToggle();

  @override
  Widget build(BuildContext context) {
    // Mimics the sun/moon icon for dark/light mode toggle
    return Container(
      width: 24,
      height: 24,
      margin: const EdgeInsets.only(right: 12),
      decoration: BoxDecoration(
        border: Border.all(color: kImageAccent, width: 1.5),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Icon(Icons.wb_sunny_outlined, size: 16, color: kImageAccent),
    );
  }
}

// --- Updated _NavButton with Hover Animation (using StatefulWidget) ---

class _NavButton extends StatefulWidget {
  final String label;
  final VoidCallback onTap;
  const _NavButton({required this.label, required this.onTap});

  @override
  State<_NavButton> createState() => _NavButtonState();
}

class _NavButtonState extends State<_NavButton> {
  bool _isHovering = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (event) => setState(() => _isHovering = true),
      onExit: (event) => setState(() => _isHovering = false),
      child: TextButton(
        onPressed: widget.onTap,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              widget.label,
              style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                fontWeight: FontWeight.bold,
                color: kImageAccent,
              ),
            ),
            // Subtle underline animation on hover
            AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              height: 2,
              width: _isHovering ? 20 : 0,
              color: kPrimaryText,
            ),
          ],
        ),
      ),
    );
  }
}

// --- Updated HeroSection for Elegant Layout ---

class HeroSection extends StatelessWidget {
  const HeroSection({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;
    final isTablet = width > kTabletWidth && width <= kDesktopWidth;
        
    // Use a Stack to position text and image side-by-side on desktop
    return Container(
      color: Colors.transparent, // Background is handled by GeometricBackground
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 100 : (isTablet ? 60 : 40),
        horizontal: isDesktop ? 120 : 24,
      ),
      constraints: BoxConstraints(minHeight: isDesktop ? 600 : 350),
      child: isDesktop
          ? Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(flex: 3, child: _HeroText()),
                const Expanded(
                  flex: 2,
                  child: _HeroIllustration(),
                ), // Illustration on the right
              ],
            )
          : Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const _HeroIllustration(isMobile: true),
                const SizedBox(height: 30),
                _HeroText(),
              ],
            ),
    );
  }
}

class _HeroText extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // The main title uses the elegant Playfair Display
        Text(
          'Mobile Application \nDeveloper',
          style: Theme.of(context).textTheme.displayLarge!.copyWith(
            fontSize: 52,
            height: 1.1,
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'HI, I AM',
          style: Theme.of(context).textTheme.bodyMedium!.copyWith(
            color: kImageAccent.withOpacity(0.8), // Gold for highlight
            letterSpacing: 2,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          'Nitha Parveen',
          style: Theme.of(context).textTheme.headlineMedium!.copyWith(
            color: kImageAccent,
            fontSize: 36,
          ),
        ),
        const SizedBox(height: 16),
        ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 500),
          child: Text(
            'Specialize in building exceptional cross-platform digital experiences using Flutter and Dart. Focused on delivering clean code, effective API integration, and strong user-centric designs.',
            style: Theme.of(context).textTheme.bodyLarge!.copyWith(
              height: 1.6,
              color: kSecondaryText,
            ),
          ),
        ),
      ],
    );
  }
}


class _GetInTouchButton extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return OutlinedButton(
      onPressed: () {},
      style: OutlinedButton.styleFrom(
        foregroundColor: kPrimaryText,
        side: const BorderSide(color: kPrimaryText, width: 2),
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.send_outlined, size: 18),
          const SizedBox(width: 8),
          Text(
            'GET IN TOUCH',
            style: Theme.of(
              context,
            ).textTheme.bodyMedium!.copyWith(fontWeight: FontWeight.bold),
          ),
        ],
      ),
    );
  }
}

class _HeroIllustration extends StatelessWidget {
  final bool isMobile;
  const _HeroIllustration({this.isMobile = false});

  @override
  Widget build(BuildContext context) {
    // This Card mimics the stylized illustration and border box from the image
    return Container(
      constraints: BoxConstraints(maxWidth: isMobile ? 300 : 400),
      margin: EdgeInsets.only(top: isMobile ? 0 : 40),
      decoration: BoxDecoration(
        border: Border.all(color: kPrimaryText.withOpacity(0.6), width: 1),
        borderRadius: BorderRadius.circular(4),
      ),
      padding: const EdgeInsets.all(20),
      child: Center(
        // Placeholder for the stylized developer illustration
        child: Image.asset(
          "assets/images/Generated Image September 26, 2025 - 3_28PM.png",
        ),
      ),
    );
  }
}

// --- SectionWrapper (Kept mostly the same) ---

class SectionWrapper extends StatelessWidget {
  final Widget child;
  const SectionWrapper({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;
    final isTablet = width > kTabletWidth && width <= kDesktopWidth;

    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
        vertical: isDesktop ? 72 : (isTablet ? 56 : 36),
        horizontal: isDesktop ? 120 : 24,
      ),
      color: Colors.transparent, // Let background show through
      child: child,
    );
  }
}

class Footer extends StatelessWidget {
  const Footer({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFF111111), // Very dark gray for subtle contrast with black background
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      child: Center(
        child: Text(
          '© 2025 Nitha Parveen. Built with Flutter.',
          style: Theme.of(context).textTheme.bodyMedium!.copyWith(color: kSecondaryText),
        ),
      ),
    );
  }
}
