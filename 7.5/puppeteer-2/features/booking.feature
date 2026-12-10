Feature: Бронирование билетов в кинотеатре

  Scenario: Успешное бронирование свободного места
    Given user is on booking page
    When user selects day "1" and session
    And user selects seat in row "1" seat "1"
    And user clicks "Забронировать"
    Then user sees confirmation page

  Scenario: Бронирование невозможно без выбора места
    Given user is on booking page
    When user selects day "1" and session
    Then booking button should be disabled