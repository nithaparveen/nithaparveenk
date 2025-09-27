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
        const Divider(color: kAccentColor, thickness: 3, endIndent: 200),
        const SizedBox(height: 16),
        Text('I\'m currently open to new opportunities and collaborations. Feel free to reach out!'),
        const SizedBox(height: 20),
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
  final IconData icon;
  final String title;
  final String value;
  final VoidCallback onTap;
  const _ContactTile({required this.icon, required this.title, required this.value, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: SizedBox(
        width: 260,
        child: Card(
  color: const Color(0xFF1A1A1A),
  elevation: 2,
  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
  child: Padding(
    padding: const EdgeInsets.all(14.0),
    child: Row(
      children: [
        FaIcon(icon, color: kPrimaryColor, size: 20),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title,
                  style: const TextStyle(
                      fontWeight: FontWeight.bold, color: Colors.white)),
              const SizedBox(height: 4),
              Text(
                value,
                style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                      color: Colors.white70,
                    ),
              ),
            ],
          ),
        )
      ],
    ),
  ),
),
      ),q
    );
  }
}
