package vn.giapha.prayer.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import vn.giapha.prayer.entity.PrayerValue;

public interface PrayerValueRepository extends JpaRepository<PrayerValue, Long> {
}
