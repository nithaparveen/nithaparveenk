import 'package:flutter/material.dart';
import 'package:flutter_web/widgets/about_section.dart';
import 'package:flutter_web/widgets/contact_section.dart';
import 'package:flutter_web/widgets/projects_section.dart';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const PortfolioApp());
}

const Color kPrimaryColor = Color(0xFF800020); // Burgundy
const Color kAccentColor = Color.fromARGB(255, 59, 35, 35);  // Rose Gold
const Color kBackgroundColor = Color(0xFFFFF8F5); // Soft Cream


const double kDesktopWidth = 800;

// --- MAIN WIDGET ---
class PortfolioApp extends StatelessWidget {
  const PortfolioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Nitha Parveen',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        // Classic Typography
        primaryColor: kPrimaryColor,
        scaffoldBackgroundColor: kBackgroundColor,
        textTheme: TextTheme(
          displayLarge: GoogleFonts.merriweather( // Serif for main title
              fontSize: 64,
              fontWeight: FontWeight.bold,
              color: kPrimaryColor),
          headlineMedium: GoogleFonts.robotoSlab( // Serif for section titles
              fontSize: 32,
              fontWeight: FontWeight.bold,
              color: kPrimaryColor),
          bodyLarge: GoogleFonts.lato(fontSize: 18, color: Color(0xFF333333)), // Sans-serif for body
          bodyMedium: GoogleFonts.lato(fontSize: 16, color: Color(0xFF555555)),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

// --- HOME SCREEN & LAYOUT ---
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // ScrollController to navigate to sections
    final ScrollController scrollController = ScrollController();
    final aboutKey = GlobalKey();
    final projectsKey = GlobalKey();
    final contactKey = GlobalKey();

    void scrollTo(GlobalKey key) {
      Scrollable.ensureVisible(key.currentContext!,
          duration: const Duration(milliseconds: 500), curve: Curves.easeInOut);
    }

    return Scaffold(
      appBar: PreferredSize(
        preferredSize: const Size.fromHeight(60.0),
        child: _ClassicAppBar(
          onAboutTap: () => scrollTo(aboutKey),
          onProjectsTap: () => scrollTo(projectsKey),
          onContactTap: () => scrollTo(contactKey),
        ),
      ),
      body: SingleChildScrollView(
        controller: scrollController,
        child: Column(
          children: <Widget>[
            const _HeroSection(),
            _SectionWrapper(key: aboutKey, child: const AboutSection()),
            _SectionWrapper(key: projectsKey, child:  ProjectsSection()),
            _SectionWrapper(key: contactKey, child: const ContactSection()),
            const _ClassicFooter(),
          ],
        ),
      ),
    );
  }
}

// --- APP BAR (HEADER/NAV) ---
class _ClassicAppBar extends StatelessWidget {
  final VoidCallback onAboutTap;
  final VoidCallback onProjectsTap;
  final VoidCallback onContactTap;

  const _ClassicAppBar({
    required this.onAboutTap,
    required this.onProjectsTap,
    required this.onContactTap,
  });

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    
    return AppBar(
      backgroundColor: Colors.white, // High contrast
      elevation: 2, // Subtle shadow for classic look
      title: Text('Nitha Parveen',
          style: GoogleFonts.merriweather(
              fontSize: 24, fontWeight: FontWeight.bold, color: kPrimaryColor)),
      
      actions: isDesktop
          ? [
              _NavButton(text: 'About', onTap: onAboutTap),
              _NavButton(text: 'Projects', onTap: onProjectsTap),
              _NavButton(text: 'Contact', onTap: onContactTap),
              const SizedBox(width: 20),
            ]
          : null,
      
      // Use a Drawer for mobile navigation
      automaticallyImplyLeading: !isDesktop, 
    );
  }
}

class _NavButton extends StatelessWidget {
  final String text;
  final VoidCallback onTap;

  const _NavButton({required this.text, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: onTap,
      child: Text(
        text.toUpperCase(),
        style: Theme.of(context).textTheme.bodyMedium!.copyWith(
            fontWeight: FontWeight.bold,
            color: kPrimaryColor),
      ),
    );
  }
}

// --- HERO SECTION ---
class _HeroSection extends StatelessWidget {
  const _HeroSection();

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    
    return Container(
      padding: EdgeInsets.symmetric(
          vertical: 100, horizontal: isDesktop ? 100 : 20),
      color: Colors.white,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Text('Hi, I\'m Nitha Parveen.',
              style: Theme.of(context).textTheme.displayLarge),
          const SizedBox(height: 20),
          Text('Flutter Developer & UI/UX Enthusiast',
              style: Theme.of(context).textTheme.headlineMedium),
          const SizedBox(height: 40),
          Container(
            constraints: const BoxConstraints(maxWidth: 600),
            child: Text(
              'Building beautiful, functional, and responsive cross-platform applications with a focus on clean architecture and high-performance interfaces.',
              style: Theme.of(context).textTheme.bodyLarge,
            ),
          ),
          const SizedBox(height: 50),
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: kAccentColor,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 20),
              textStyle: GoogleFonts.lato(fontWeight: FontWeight.bold, fontSize: 16),
            ),
            child: const Text('VIEW MY PROJECTS'),
          ),
        ],
      ),
    );
  }
}

// --- FOOTER ---
class _ClassicFooter extends StatelessWidget {
  const _ClassicFooter();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      color: kPrimaryColor,
      child: Center(
        child: Text(
          '© 2025 Nitha Parveen. All Rights Reserved. Built with Flutter.',
          style: Theme.of(context).textTheme.bodyMedium!.copyWith(color: Colors.white70),
        ),
      ),
    );
  }
}

// --- SECTION WRAPPER for consistent padding ---
class _SectionWrapper extends StatelessWidget {
  final Widget child;

  const _SectionWrapper({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
          vertical: 80, horizontal: isDesktop ? 100 : 20),
      color: kBackgroundColor,
      child: child,
    );
  }
}