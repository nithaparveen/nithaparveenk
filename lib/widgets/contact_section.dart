import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:url_launcher/url_launcher.dart';

class ContactSection extends StatelessWidget {
  const ContactSection({super.key});

  Future<void> _launch(String url) async {
    final uri = Uri.parse(url);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Get in Touch', style: Theme.of(context).textTheme.headlineMedium),
        // Use a simple, thin line below the heading
        const Divider(color: kImageAccent, thickness: 1.5, height: 20, endIndent: 200), 
        const SizedBox(height: 16),
        Text(
          'I\'m currently open to new opportunities and collaborations. Feel free to reach out!',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(color: kSecondaryText),
        ),const SizedBox(height: 30),
        Wrap(
          spacing: isDesktop ? 48 : 24,
          runSpacing: 16,
          children: [
            _ContactTile(
              icon: FontAwesomeIcons.envelope,
              title: 'Email',
              value: 'parveennitha@gmail.com',
              onTap: () => _launch('mailto:parveennitha@gmail.com'),
            ),
            _ContactTile(
              icon: FontAwesomeIcons.linkedin,
              title: 'LinkedIn',
              value: '/in/nithaparveenk',
              onTap: () => _launch('https://www.linkedin.com/in/nithaparveenk/'),
            ),
            _ContactTile(
              icon: FontAwesomeIcons.github,
              title: 'GitHub',
              value: '@nithaparveen',
              onTap: () => _launch('https://github.com/nithaparveen'),
            ),
          ],
        )
      ],
    );
  }
}

class _ContactTile extends StatelessWidget {
  final FaIconData icon;
  final String title;
  final String value;
  final VoidCallback onTap;
  const _ContactTile({required this.icon, required this.title, required this.value, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: SizedBox(
        width: 270,
        // Use a very dark card with a subtle gold border
        child: Container(
          decoration: BoxDecoration(
            color: const Color(0xFF151515), // Very dark gray for tile background
            borderRadius: BorderRadius.circular(4),
            border: Border.all(color: kImageAccent.withOpacity(0.5), width: 1.0), // Subtle gold border
          ),
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Row(
              children: [
                // Icon in Gold accent color
                FaIcon(icon, color: kImageAccent, size: 24),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title, 
                        style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                          fontWeight: FontWeight.bold,
                          color: kImageAccent, // Gold title
                          letterSpacing: 1.0,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        value, 
                        style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                          color: kSecondaryText.withOpacity(0.8),
                        ),
                      ),
                    ],
                  ),
                )
              ],
            ),
          ),
        ),
      ),
    );
  }
}
