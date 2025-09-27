import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class ExperienceSection extends StatelessWidget {
  const ExperienceSection({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Work Experience',
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const Divider(color: kAccentColor, thickness: 3, endIndent: 200),
        const SizedBox(height: 16),
        Column(
          children: const [
            ExperienceCard(
              title: 'Mobile Application Developer',
              company: 'UPC Group',
              location: 'Dubai, United Arab Emirates',
              duration: 'June 2025 -  Present',
              bullets: [
                'Designed, developed and implemented firmware to support embedded product concepts.',
                'Assisted in troubleshooting and debugging existing applications.',
              ],
            ),
            SizedBox(height: 18),
            ExperienceCard(
              title: 'Mobile Application Developer',
              company: 'Spiderworks Technologies Pvt Ltd',
              location: 'Ernakulam, Kerala IN',
              duration: 'July 2024 - June 2025',
              bullets: [
                'Developed mobile applications with Flutter for diverse client projects.',
                'Collaborated with designers to create intuitive user interfaces.',
                'Assisted in troubleshooting and debugging existing applications.',
                'Participated in team meetings to evaluate project progress.',
              ],
            ),
            SizedBox(height: 18),
            ExperienceCard(
              title: 'Flutter Developer Intern',
              company: 'Luminar TechnoHub',
              location: 'Ernakulam, Kerala IN',
              duration: 'February 2024 - July 2024',
              bullets: [
                'Designed, developed and implemented firmware to support embedded product concepts.',
                'Integrated RESTful APIs to enhance app functionality.',
                'Recommended improvements to facilitate team workflow.',
              ],
            ),
          ],
        ),
      ],
    );
  }
}

class ExperienceCard extends StatelessWidget {
  final String title;
  final String company;
  final String location;
  final String duration;
  final List<String> bullets;
  const ExperienceCard({
    required this.title,
    required this.company,
    required this.location,
    required this.duration,
    required this.bullets,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
  color: const Color(0xFF1A1A1A), // dark card
  elevation: 3,
  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
  child: Padding(
    padding: const EdgeInsets.all(16.0),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(
                fontWeight: FontWeight.bold,
                color: kPrimaryColor,
              ),
        ),
        const SizedBox(height: 4),
        Text(
          company,
          style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                fontWeight: FontWeight.bold,
                color: kAccentColor,
              ),
        ),
        const SizedBox(height: 4),
        Text(
          '$location | $duration',
          style: Theme.of(context).textTheme.bodyMedium!
              .copyWith(color: Colors.white70),
        ),
        const SizedBox(height: 8),
        ...bullets.map(
          (b) => Padding(
            padding: const EdgeInsets.symmetric(vertical: 4.0),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('\u2022 ', style: TextStyle(fontSize: 18, color: Colors.white70)),
                Expanded(
                  child: Text(
                    b,
                    style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                          color: Colors.white70,
                        ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    ),
  ),
);

  }
}
